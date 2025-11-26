import fp from 'fastify-plugin'
import fastifyMongo from '@fastify/mongodb'

async function datasourcePlugin(app, opts) {
app.log.info('Connecting to MongoDB')
  app.register(fastifyMongo, {
    url: 'mongodb://localhost:27017/fastify-backend',
  })
    app.decorate('source', {

        async insertUser(user) {
          const {db} = app.mongo
          const collection = db.collection('users')
          const result = await collection.insertOne(user)
          return result.insertedId.toString()
        },

        async findUserByEmail(email) {
          const {db}= app.mongo
          const collection  = db.collection('users')
          return await collection.findOne({email})
        },

        async insertCrud(crud) {
            const { db } = app.mongo
            const _id = new app.mongo.ObjectId()
            crud._id = _id
            crud.id = _id.toString()
            const collection = db.collection('crud')
            const result = await collection.insertOne(crud)
            return result.insertedId
        },

        async readCrud(filters, sort = {order: 1}) {
          const collection = app.mongo.db.collection('crud')
          const result = await collection.find(filters).sort(sort).toArray()
          return result

        },

        async deleteCrud(CrudId) {
          const collection = app.mongo.db.collection('crud')
          const result = await collection.deleteOne({
            _id: new app.mongo.ObjectId(crudId),
          })
          return result.deletedCount
        },

    })
}

export default fp(datasourcePlugin)
