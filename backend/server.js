const app = require('./src/app')
const connectDB = require('./src/db/connect')
const config = require('./src/config/index')

connectDB().then(() => {
  app.listen(config.PORT, () => {
    console.log(`Server running at http://localhost:${config.PORT}`)
  })
})
