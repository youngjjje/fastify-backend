function authPlugin(app, opts, next) {
  app.route({
    method: 'GET',
    url: '/login',
    handler: menuHandler,
  })
  next()
}

async function menuHandler(request, reply) {
  this.log.info('Logging GET /login from this')
  request.log.info('Logging GET /login from request')
  throw new Error('Not implemented')
}
export default authPlugin
