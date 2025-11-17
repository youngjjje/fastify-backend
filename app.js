import authPlugin from "./plugins/auth.js"

const serverOptions = {
  logger: true,
}

async function appPlugin(app, opts) {
  app.get('/', async function homeHandler() {
    return {
      api: 'fastify-login-api',
      version: 1,
    }
  })

  app.register(authPlugin)
}

export default appPlugin
export { serverOptions as options }
