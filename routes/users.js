

export default async function usersRoutes(app, opts) {
    //회원가입
    app.post('/users/signup', async (request, reply) => {
        const {id, name, email} = request.body

        const existing = await app.source.findUserByEmail(email)
        if(existing) {
            return reply.code(409).send({error: 'User already exists'})
        }

        const newId = await app.source.insertUser({
            id,
            name,
            email,
            createdAt: new Date(),
        })

        reply.code(201).send({id: newId})
    })

    // 로그인
    app.post('/users/login', async (request, reply) => {
        const {email, id} = request.body

        const user = await app.source.findUserByEmail(email)
        if (!user || user.id !== id) {
            return reply.code(401).send({error: 'Invaild credentials'})
        }

        // JWT 발급
        const token = app.jwt.sign({
            userId: user.id,
            email: user.email,
        })

        return reply.send({token})
    })
}