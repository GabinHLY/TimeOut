import { FastifyInstance } from 'fastify'
import { ZodTypeProvider } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { db } from '../db'
import { teams } from '../db/schema'

export async function teamsRoutes(app: FastifyInstance) {
    const f = app.withTypeProvider<ZodTypeProvider>()

    f.get(
        '/',
        {
            schema: {
                response: {
                    200: z.array(
                        z.object({
                            id: z.number(),
                            name: z.string(),
                            city: z.string().nullable(),
                            color: z.string().nullable(),
                            createdAt: z.date(),
                        })
                    ),
                },
            },
        },
        async () => {
            return await db.select().from(teams)
        }
    )

    f.post(
        '/',
        {
            schema: {
                body: z.object({
                    name: z.string().min(1),
                }),
                response: {
                    201: z.object({
                        id: z.number(),
                    }),
                },
            },
        },
        async (request, reply) => {
            const { name } = request.body
            const [inserted] = await db.insert(teams).values({ name }).returning({ id: teams.id })
            reply.status(201).send(inserted)
        }
    )
}
