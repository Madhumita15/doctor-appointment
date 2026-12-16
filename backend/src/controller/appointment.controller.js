const {createAppointmentService, getAllAppointmentService, getMyAppointmentService, changeAppointmentStatusService} = require('../service/appointment.service')
const httpStatusCode = require('../utils/httpStatusCode')

class AppointmentController{

    async createAppointment(req, res){
        const userId = req.user._id
        const {date, time, doctorId} = req.body
        const appointment = await createAppointmentService({date, time, userId, doctorId})
        return res.status(httpStatusCode.CREATED).json({
            message: "Appointment created successfully!",
            success: true,
            data: appointment
        })

    }

     async getAllAppointment(req, res){
        const appointments = await getAllAppointmentService()
        return res.status(httpStatusCode.OK).json({
            message: "All Appointment get successfully!",
            success: true,
            data: appointments
        })

    }


    async getMyAppointment(req, res){
        const userId = req.user._id
        const appointments = await getMyAppointmentService(userId)
        return res.status(httpStatusCode.OK).json({
            message: "My Appointment get successfully!",
            success: true,
            data: appointments
        })

    }


    async changeAppointment(req, res){
        const userId = req.user._id
        const {status} = req.body
        const appointmentId = req.params.id
        const appointment = await changeAppointmentStatusService({userId, status, appointmentId})
        return res.status(httpStatusCode.OK).json({
            message: "Appointment status updated successfully!",
            success: true,
            data: appointment
        })

    }

}

module.exports = new AppointmentController()