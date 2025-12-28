const mongoose = require('mongoose')
const config = require('../config/index')

const connectDB = async () => {
  try {
    await mongoose.connect(config.MONGODB_URI)
    console.log('MongoDB connected')
  } catch (err) {
    console.error('MongoDB connection error:', err)
    process.exit(1)
  }
}

module.exports = connectDB
