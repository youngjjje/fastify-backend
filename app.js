import authPlugin from "./plugins/auth.js"
import itemsPlugin from "./routes/items.js"
import datasourcePlugin from "./plugins/datasource.js"
import usersRoutes from "./routes/users.js"

const serverOptions = {
  logger: true,
  ajv: {
    customOptions: {
      allErrors: true,
    },
  },

}

async function appPlugin(app, opts) {
  app.decorateRequest('isCrud', function isCrud() {
    return this.headers['x-api-key'] === 'fastify-rocks'
  })
  app.decorate('authOnlyCrud', async function (request, reply) {
    if (!request.isCrud()) {
      reply.code(401)
      throw new Error('Invalid API key')
    }
  })
  app.addHook('onReady', async function hook() {
    this.log.info(`onReady runs from file ${import.meta.url}`)
  })
  app.addHook('onClose', function hook(app, done) {
    app.log.info(`onClose runs from file ${import.meta.url}`)
    done()
  })

  app.get('/', async function homeHandler() {
    return {
      api: 'fastify-login-api',
      version: 1,
    }
  })

  app.register(datasourcePlugin)
  app.register(authPlugin)
  app.register(itemsPlugin)
  app.register(usersRoutes)
}

export default appPlugin
export { serverOptions as options }
