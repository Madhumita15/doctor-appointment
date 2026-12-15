const express = require('express')
const router = express.Router()
const authRouter = require('../router/auth.router')
const doctorRouter = require('../router/doctor.router')
const appointmentRouter = require('../router/appointment.router')


router.use("/api/v1/auth", authRouter)
router.use("/api/v1", doctorRouter)
router.use("/api/v1", appointmentRouter)

module.exports = router