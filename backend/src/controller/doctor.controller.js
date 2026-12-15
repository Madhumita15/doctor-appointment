const { createDoctorService, getAllDoctorService } = require('../service/doctor.service')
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


    async getAllDoctor(req, res){
        const doctor = await getAllDoctorService()
        return res.status(httpStatusCode.OK).json({
            success: true,
            message: "Doctor created successfully!",
            data: doctor
        })
    }

}

module.exports = new DoctorController()