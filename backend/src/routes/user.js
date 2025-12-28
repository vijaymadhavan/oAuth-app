const express = require('express')
const { authenticateJWT } = require('../middleware/authMiddleware')
const { getUser } = require('../controllers/userController')

const router = express.Router()
router.get('/me', authenticateJWT, getUser)

module.exports = router
