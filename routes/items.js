

export function itemsPlugin(app, opts, next) {

    // app.get('/login;', { handler: menuHandler })
    app.get('/crud', {handler: loginHandler})

    const jsonSchemaBody = {
    type: 'object',
    required: ['id', 'mail', 'name', 'content'],
    properties: {
      id: { type: 'string', minLength: 3, maxLength: 50 },
      mail: { type: 'string', minLength: 3, maxLength: 50 },
      name: { type: 'string', minLength: 3, maxLength: 50 },
      content: { type: 'string', minLength: 3, maxLength: 50 },
    },
  }


    app.post('/crud', {
        config: { auth: true },
        schema: {
            body: jsonSchemaBody,
        },

        handler: async function addToCrud(request, reply) {
        const { id, mail, name, content } = request.body
        const newCrudId = await app.source.insertCrud({
            id,
            mail,
            name,
            content,
            createdAt: new Date(),
        })
        reply.code(201)
        return { id: newCrudId }
        },
    })

    app.delete('/crud/:id', {
        config: { auth: true },
        schema: {
        params: {
            type: 'object',
            properties: {
            id: { type: 'string', minLength: 24, maxLength: 24 },
            },
        },
        },
        handler: async function removeFromCrud(request, reply) {
        const { id } = request.params
        const [crud] = await app.source.readCrud({ id })
        if (!crud) {
            reply.code(404)
            throw new Error('Not found')
        }
        await app.source.deleteCrud(id)
        reply.code(204)
        },
    })


    next()
}

async function loginHandler(request, reply) {
    const crud = await this.source.readCrud()
    return crud

}

export default itemsPlugin