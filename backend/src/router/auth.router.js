const express = require('express')
const router = express.Router()
const asyncHandeler = require('../middleware/asyncHandeler.middleware')
const AuthController = require('../controller/auth.controller')
const validation = require('../validations/index')
const authValidation = require('../validations/user.validation')
const authMiddleware = require('../middleware/auth.middleware')

router.post('/register', validation(authValidation.register), asyncHandeler(AuthController.register) )
router.post('/login',validation(authValidation.login), asyncHandeler(AuthController.login))
router.post('/verify-email',validation(authValidation.verifyEmail), asyncHandeler(AuthController.mailVerify))
router.post('/logout',authMiddleware.verifyToken, asyncHandeler(AuthController.logout))

module.exports = router