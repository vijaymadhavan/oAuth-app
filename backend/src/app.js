// app.js

const express = require('express')
const cors = require('cors')
const authRoutes = require('./routes/auth')
const userRoutes = require('./routes/user')

const cookieParser = require('cookie-parser')
// const csurf = require('csurf')

const app = express()

app.use(express.json())
app.use(
  cors({
    origin: 'http://localhost:5173', // your frontend origin
    credentials: true, // allow cookies to be sent
  }),
)
app.use(cookieParser())
// app.use(csurf({ cookie: true }))
app.use('/auth', authRoutes)
app.use('/api', userRoutes)

module.exports = app
