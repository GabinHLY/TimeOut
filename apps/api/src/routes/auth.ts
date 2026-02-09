import { FastifyInstance } from 'fastify'
import { ZodTypeProvider } from 'fastify-type-provider-zod'
import { z } from 'zod'
import bcrypt from 'bcryptjs'
import { eq } from 'drizzle-orm'
import { db } from '../db'
import { users, teams } from '../db/schema'

export async function authRoutes(app: FastifyInstance) {
    const f = app.withTypeProvider<ZodTypeProvider>()

    f.post(
        '/register',
        {
            schema: {
                body: z.object({
                    email: z.string().email(),
                    password: z.string().min(6),
                    name: z.string().min(1),
                    // Distinction: Create vs Join
                    mode: z.enum(['create', 'join']),
                    // If creating
                    teamName: z.string().optional(),
                    teamCity: z.string().optional(),
                    teamColor: z.string().optional(),
                    // If joining
                    teamId: z.number().optional(),
                }).refine((data) => {
                    if (data.mode === 'create') {
                        return !!data.teamName
                    } else {
                        return !!data.teamId
                    }
                }, {
                    message: "teamName is required for create mode, teamId is required for join mode",
                    path: ["teamName", "teamId"]
                }),
                response: {
                    201: z.object({
                        token: z.string(),
                        user: z.object({
                            id: z.number(),
                            email: z.string(),
                            name: z.string(),
                            teamId: z.number().nullable(),
                        }),
                    }),
                },
            },
        },
        async (request, reply) => {
            const { email, password, name, mode, teamName, teamCity, teamColor, teamId } = request.body

            // Check email existence
            const existingUser = await db.select().from(users).where(eq(users.email, email)).limit(1)
            if (existingUser.length > 0) {
                return reply.status(409).send({ message: 'User already exists' } as any)
            }

            const hashedPassword = await bcrypt.hash(password, 10)

            let finalTeamId: number | null = null

            if (mode === 'create') {
                // Create team
                const [newTeam] = await db.insert(teams).values({
                    name: teamName!,
                    city: teamCity,
                    color: teamColor,
                }).returning({ id: teams.id })
                finalTeamId = newTeam.id
            } else {
                // Join team
                // Verify team exists
                const existingTeam = await db.select().from(teams).where(eq(teams.id, teamId!)).limit(1)
                if (existingTeam.length === 0) {
                    return reply.status(404).send({ message: 'Team not found' } as any)
                }
                finalTeamId = teamId!
            }

            // Create User
            const [newUser] = await db.insert(users).values({
                email,
                password: hashedPassword,
                name,
                teamId: finalTeamId,
            }).returning()

            const token = app.jwt.sign({ id: newUser.id, email: newUser.email, teamId: newUser.teamId })

            return reply.status(201).send({
                token,
                user: {
                    id: newUser.id,
                    email: newUser.email,
                    name: newUser.name,
                    teamId: newUser.teamId,
                },
            })
        }
    )

    f.post(
        '/login',
        {
            schema: {
                body: z.object({
                    email: z.string().email(),
                    password: z.string(),
                }),
                response: {
                    200: z.object({
                        token: z.string(),
                        user: z.object({
                            id: z.number(),
                            email: z.string(),
                            name: z.string(),
                            teamId: z.number().nullable(),
                        }),
                    }),
                },
            },
        },
        async (request, reply) => {
            const { email, password } = request.body

            const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1)
            if (!user) {
                return reply.status(401).send({ message: 'Invalid credentials' } as any)
            }

            const validPassword = await bcrypt.compare(password, user.password)
            if (!validPassword) {
                return reply.status(401).send({ message: 'Invalid credentials' } as any)
            }

            const token = app.jwt.sign({ id: user.id, email: user.email, teamId: user.teamId })

            return {
                token,
                user: {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                    teamId: user.teamId,
                },
            }
        }
    )

    f.get(
        '/me',
        {
            onRequest: [app.authenticate],
        },
        async (request) => {
            const userId = request.user.id
            const [user] = await db.select().from(users).where(eq(users.id, userId)).limit(1)
            return user
        }
    )
}
