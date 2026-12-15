
import { AppointmentType } from "@/typescript/type/appointment.type";
import { InputType } from "@/typescript/type/input.type";
import { CalendarDays, Clock, Stethoscope } from "lucide-react";

export const appointmentInputData: InputType<AppointmentType>[] = [
  {
    name: "date",
    label: "Appointment Date",
    type: "date",
    required: true,
    placeholder: "Select appointment date",
    icon: CalendarDays,
  },
  {
    name: "time",
    label: "Appointment Time",
    type: "time",
    required: true,
    placeholder: "Select appointment time",
    icon: Clock,
  },
  {
    name: "doctorId",
    label: "Select Doctor",
    type: "select",
    required: true,
    placeholder: "Choose a doctor",
    icon: Stethoscope,
  },
];
