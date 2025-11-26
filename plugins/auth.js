import fp from 'fastify-plugin'
import jwt from '@fastify/jwt'

async function authPlugin(app, opts) {
  app.register(jwt, {
    secret: 'super-secret-key',
  })

  // JWT 인증 미들웨어
  app.decorate("authenticate", async function (request, reply) {
    try {
      await request.jwtVerify()
    } catch (err) {
      reply.code(401).send({error: "Unauthorized"})
    }
  })

  // API 검사
  // app.decorateRequest('isCrud', function isCrud() {
  //   return this.headers['x-api-key'] === 'fastify-rocks'
  // })

  // app.decorate('authOnlyCrud', async function (request, reply) {
  //   if (!request.isCrud()) {
  //     reply.code(401)
  //     throw new Error('Invalid API key')
  //   }
  // })

  app.addHook('onRoute', function hook(routeOptions) {
    if (routeOptions.config?.auth === true) {
      routeOptions.onRequest = [app.authOnlyCrud].concat(
        routeOptions.onRequest || []
      )
    }
  })

}
export default fp(authPlugin)
