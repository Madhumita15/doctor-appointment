const { createDoctorService, getAllDoctorService, getDoctorByIdService } = require('../service/doctor.service')
const httpStatusCode = require('../utils/httpStatusCode')


class DoctorController{

    async createDoctor(req, res){
        const {name, specialization, fees, availableSlots} = req.body
        const doctor = await createDoctorService({name, specialization, fees, availableSlots})
        return res.status(httpStatusCode.CREATED).json({
            success: true,
            message: "Doctor created successfully!",
            data: doctor
        })
    }

    async getDoctorById(req, res){
        const doctorId = req.params.id
        const doctor = await getDoctorByIdService(doctorId)
        return res.status(httpStatusCode.OK).json({
            success: true,
            message: "Doctor get successfully!",
            data: doctor
        })
    }


    async getAllDoctor(req, res){
        const doctors = await getAllDoctorService()
        return res.status(httpStatusCode.OK).json({
            success: true,
            message: "Doctors get successfully!",
            data: doctors
        })
    }

}

module.exports = new DoctorController()