// models/userModel.js
const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
  providerId: String,
  email: { type: String, required: true, unique: true },
  name: String,
  avatar: String,
})

const User = mongoose.model('User', userSchema)

async function findUserByProviderId(providerId) {
  return await User.findOne({ providerId })
}
async function findUserByEmail(email) {
  return await User.findOne({ email })
}

async function createUser(data) {
  const user = new User(data)
  return await user.save()
}
async function updateUser(user, data) {
  return await User.findByIdAndUpdate(
    user._id,
    {
      name: data.name,
      avatar: data.picture || data.avatar_url,
    },
    { new: true },
  )
}

module.exports = {
  findUserByProviderId,
  findUserByEmail,
  createUser,
  updateUser,
  User,
}
