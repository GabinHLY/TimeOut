import '@fastify/jwt'

declare module '@fastify/jwt' {
    interface FastifyJWT {
        payload: { id: number; email: string; teamId: number | null } // payload type is used for signing and verifying
        user: {
            id: number
            email: string
            teamId: number | null
        } // user type is return type of `request.user` object
    }
}
