
import { DoctorInputType } from "@/typescript/type/doctor.type";
import { InputType } from "@/typescript/type/input.type";
import {
  UserRound,
  Stethoscope,
  IndianRupee,
} from "lucide-react";

export const doctorInputData: InputType<DoctorInputType>[] = [
  {
    name: "name",
    label: "Doctor Name",
    type: "text",
    required: true,
    placeholder: "Enter doctor name",
    icon: UserRound,
  },
  {
    name: "specialization",
    label: "Specialization",
    type: "text",
    required: true,
    placeholder: "Enter doctor specialization",
    icon: Stethoscope,
  },
  {
    name: "fees",
    label: "Consultation Fees",
    type: "number",
    required: true,
    placeholder: "Enter consultation fees",
    icon: IndianRupee,
  },
];
