export type DoctorType = {
    _id: string;
    name: string,
    specialization: string,
    fees: number;
    availableSlots: {
        date: string,
        time: string
    }[]
}

export type DoctorInputType = {
    name: string,
    specialization: string,
    fees: number;
}
