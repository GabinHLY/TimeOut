import fastify from 'fastify'
import cors from '@fastify/cors'
import { serializerCompiler, validatorCompiler, ZodTypeProvider } from 'fastify-type-provider-zod'
import fastifyJwt from '@fastify/jwt'
import { z } from 'zod'
import { teamsRoutes } from './routes/teams'
import { matchesRoutes } from './routes/matches'
import { authRoutes } from './routes/auth'

export const buildApp = async () => {
    const app = fastify({
        logger: {
            level: process.env.LOG_LEVEL || 'info',
            transport:
                process.env.NODE_ENV !== 'production'
                    ? {
                        target: 'pino-pretty',
                        options: {
                            translateTime: 'HH:MM:ss Z',
                            ignore: 'pid,hostname',
                        },
                    }
                    : undefined,
        },
    }).withTypeProvider<ZodTypeProvider>()

    app.setValidatorCompiler(validatorCompiler)
    app.setSerializerCompiler(serializerCompiler)

    await app.register(cors, {
        origin: '*', // Adjust for production
    })

    await app.register(fastifyJwt, {
        secret: process.env.JWT_SECRET || 'supersecret',
    })

    app.decorate('authenticate', async (request: any, reply: any) => {
        try {
            await request.jwtVerify()
        } catch (err) {
            reply.send(err)
        }
    })

    app.get('/health', async () => {
        return { status: 'ok' }
    })

    // Routes will be registered here
    await app.register(teamsRoutes, { prefix: '/api/v1/teams' })
    await app.register(matchesRoutes, { prefix: '/api/v1/matches' })
    await app.register(authRoutes, { prefix: '/api/v1/auth' })

    return app
}
