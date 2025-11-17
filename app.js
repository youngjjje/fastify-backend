const serverOptions = {
  logger: true,
}

async function appPlugin(app, opts) {
  app.get('/', async function homeHandler() {
    return {
      api: 'fastify-restaurant-api',
      version: 1,
    }
  })
}

export default appPlugin
export { serverOptions as options }
