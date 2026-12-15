const httpStatusCode = require("../utils/httpStatusCode");
const Doctor = require('../models/doctor.model')

const createDoctorService = async({name, specialization, fees, availableSlots})=>{
    const createDoctor = new Doctor({
        name,
        specialization,
        fees,
        availableSlots
    })

    const doctor = await createDoctor.save()
    return doctor

}


const getAllDoctorService = async()=>{
    const createDoctor = await Doctor.find()
    return createDoctor

}

module.exports = {createDoctorService, getAllDoctorService}