
const Doctor = require('../models/doctor.model')
const httpStatusCode = require('../utils/httpStatusCode')

const createDoctorService = async({name, specialization, fees, availableSlots})=>{
    const createDoctor = new Doctor({
        name,
        specialization,
        fees: Number(fees),
        availableSlots
    })

    const doctor = await createDoctor.save()
    return doctor

}

const getDoctorByIdService = async(doctorId)=>{

    const doctor = await Doctor.findById(doctorId)
    if(!doctor){
        const error = new Error("Doctor not found")
        error.statusCode = httpStatusCode.NOT_FOUND
        throw error
    }
    return doctor

}


const getAllDoctorService = async()=>{
    const doctors = await Doctor.find().sort({ createdAt: -1 })
    return doctors

}

module.exports = {createDoctorService, getAllDoctorService, getDoctorByIdService}