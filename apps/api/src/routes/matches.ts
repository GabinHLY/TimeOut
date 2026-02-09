import { FastifyInstance } from 'fastify'
import { ZodTypeProvider } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { db } from '../db'
import { matches } from '../db/schema'

export async function matchesRoutes(app: FastifyInstance) {
    const f = app.withTypeProvider<ZodTypeProvider>()

    f.get(
        '/',
        {
            schema: {
                response: {
                    200: z.array(
                        z.object({
                            id: z.number(),
                            homeTeamId: z.number(),
                            awayTeamId: z.number(),
                            date: z.date(),
                            scoreHome: z.number().nullable(),
                            scoreAway: z.number().nullable(),
                        })
                    ),
                },
            },
        },
        async () => {
            return await db.select().from(matches)
        }
    )

    f.post(
        '/',
        {
            schema: {
                body: z.object({
                    homeTeamId: z.number(),
                    awayTeamId: z.number(),
                    date: z.string().datetime(), // Accepts ISO date string
                }),
                response: {
                    201: z.object({
                        id: z.number(),
                    }),
                },
            },
        },
        async (request, reply) => {
            const { homeTeamId, awayTeamId, date } = request.body
            const [inserted] = await db
                .insert(matches)
                .values({
                    homeTeamId,
                    awayTeamId,
                    date: new Date(date),
                })
                .returning({ id: matches.id })
            reply.status(201).send(inserted)
        }
    )
}
