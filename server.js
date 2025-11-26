import fastify from 'fastify'
import appPlugin, { options } from './app.js'

const app = fastify(options)


app.register(appPlugin)
const port = process.env.PORT || 3000
await app.listen({ host: '0.0.0.0', port })
