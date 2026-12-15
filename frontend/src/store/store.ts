import { configureStore } from "@reduxjs/toolkit";
import authReducer from '../store/slices/auth.slice'
import doctorReducer from '../store/slices/doctor.slice'
import appointmentReducer from '../store/slices/appointment.slice'

export const store = configureStore({
    reducer: {
        auth: authReducer,
        doctor: doctorReducer,
        appointment: appointmentReducer
    }
})