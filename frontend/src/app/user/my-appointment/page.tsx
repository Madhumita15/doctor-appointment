
"use client";

import { useAppDispatch, useAppSeletor } from "@/services/helper/redux";
import { getMyDoctorAppointments, updateMyAppointmentStatus } from "@/store/slices/appointment.slice";
import { useEffect } from "react";
import { format } from "date-fns";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  Loader2,
  CalendarDays,
  RefreshCw,
  CalendarCheck,
  Clock,
  XCircle,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";

const MyAppointment = () => {
  const { loading, myappointMentDate, error } = useAppSeletor(
    (state) => state.appointment
  );

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getMyDoctorAppointments());
  }, [dispatch]);

  const appointments = Array.isArray(myappointMentDate)
    ? myappointMentDate
    : [];

  const fetchAppointments = () => {
    dispatch(getMyDoctorAppointments());
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(":").map(Number);
    const date = new Date();
    date.setHours(hours, minutes);

    return format(date, "hh:mm a");
  };



  const handleAppointmentStatus = async({appointmentId, status}: {appointmentId: string, status: "booked" | "cancelled"})=>{
    try {
     const response =  await dispatch(updateMyAppointmentStatus({appointmentId, status}))
     console.log("response", response)
     if(response.payload.success === true){
      toast.success(response.payload.message)
     }

      
    } catch (error) {
      console.log(error)
      
    }

  }

  return (
    <div className="min-h-screen space-y-7 bg-[#09090f] p-4 text-gray-100 md:p-7">

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-purple-400">
            <CalendarCheck size={20} />
            <span className="text-sm font-semibold tracking-wide">
              MEDICARE
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
            My Appointments
          </h1>

          <p className="text-sm text-gray-400">
            View and manage your doctor appointments.
          </p>
        </div>

        <Button
          variant="outline"
          onClick={fetchAppointments}
          disabled={loading.get}
          className="border-purple-500/20 bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 hover:text-purple-300"
        >
          <RefreshCw
            className={`mr-2 h-4 w-4 ${
              loading.get ? "animate-spin" : ""
            }`}
          />
          Refresh
        </Button>
      </div>

      {/* Loading */}
      {loading.get ? (
        <div className="flex min-h-[350px] flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-[#11111b]">
          <Loader2 className="h-9 w-9 animate-spin text-purple-400" />
          <p className="text-sm font-medium text-purple-300">
            Loading your appointments...
          </p>
        </div>
      ) : error.get ? (
      
        <div className="flex min-h-[300px] flex-col items-center justify-center gap-4 rounded-2xl border border-red-500/20 bg-[#11111b] p-6">
          <div className="rounded-full border border-red-500/20 bg-red-500/10 p-4">
            <XCircle className="h-8 w-8 text-red-400" />
          </div>

          <div className="text-center">
            <h3 className="font-semibold text-white">
              Unable to Load Appointments
            </h3>

            <p className="mt-1 text-sm text-red-400">
              {typeof error.get === "string"
                ? error.get
                : "Something went wrong. Please try again."}
            </p>
          </div>

          <Button
            onClick={fetchAppointments}
            className="bg-purple-600 text-white hover:bg-purple-700"
          >
            Try Again
          </Button>
        </div>
      ) : appointments.length === 0 ? (
        /* Empty State */
        <div className="flex min-h-[350px] flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-[#11111b] p-6 text-center">
          <div className="rounded-full border border-purple-500/20 bg-purple-500/10 p-5">
            <CalendarDays className="h-10 w-10 text-purple-400" />
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">
              No Appointments Yet
            </h3>

            <p className="mt-1 text-sm text-gray-400">
              You havent booked any doctor appointments yet.
            </p>
          </div>
        </div>
      ) : (
        /* Appointment Table */
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#11111b] shadow-xl shadow-black/10">

          {/* Table Header */}
          <div className="flex flex-col gap-2 border-b border-white/10 bg-purple-500/5 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-white">
                Booking History
              </h2>

              <p className="mt-1 text-xs text-gray-400">
                Your scheduled doctor appointments
              </p>
            </div>

            <Badge className="w-fit border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-purple-400 hover:bg-purple-500/10">
              {appointments.length} Total Bookings
            </Badge>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-white/10 bg-white/[0.02] hover:bg-white/[0.02]">
                  <TableHead className="font-semibold text-purple-300">
                    Sl. No.
                  </TableHead>

                  <TableHead className="font-semibold text-purple-300">
                    Doctor Name
                  </TableHead>

                  <TableHead className="font-semibold text-purple-300">
                    Doctor Specialization
                  </TableHead>

                  <TableHead className="font-semibold text-purple-300">
                    Date
                  </TableHead>

                  <TableHead className="font-semibold text-purple-300">
                    Time
                  </TableHead>

                  <TableHead className="font-semibold text-purple-300">
                    Status
                  </TableHead>

                  <TableHead className="font-semibold text-purple-300">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {appointments.map((appointment: any, index: number) => (
                  <TableRow
                    key={appointment._id}
                    className="border-white/5 transition-colors hover:bg-purple-500/5"
                  >
                    <TableCell className="font-medium text-gray-500">
                      {String(index + 1).padStart(2, "0")}
                    </TableCell>

                    <TableCell className="font-mono text-xs text-gray-400">
                      {appointment.doctorId.name}
                    </TableCell>

                    <TableCell className="font-mono text-xs text-gray-400">
                      {appointment.doctorId.specialization}
                    </TableCell>

                    <TableCell className="whitespace-nowrap font-medium text-gray-200">
                      {format(
                        new Date(appointment.date),
                        "dd MMM yyyy"
                      )}
                    </TableCell>

                    <TableCell className="whitespace-nowrap font-medium text-gray-200">
                      <span className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-purple-400" />
                        {formatTime(appointment.time)}
                      </span>
                    </TableCell>

                    <TableCell>
                      <Badge
                        className={
                          appointment.status === "booked"
                            ? "border border-purple-500/20 bg-purple-500/10 text-purple-400 hover:bg-purple-500/10"
                            : "border border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/10"
                        }
                      >
                        {appointment.status}
                      </Badge>
                    </TableCell>

                    {/* Actions */}
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          disabled={appointment.status === "booked"}
                          onClick={()=> handleAppointmentStatus({appointmentId: appointment._id, status: "booked"})}
                          className="cursor-pointer h-8 border border-purple-500/20 bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 hover:text-purple-300 disabled:opacity-40"
                        >
                          <CheckCircle2 className="mr-1 h-3.5 w-3.5" />
                          Booked
                        </Button>

                        <Button
                          size="sm"
                          variant="outline"
                          onClick={()=> handleAppointmentStatus({appointmentId: appointment._id, status: "cancelled"})}
                          disabled={appointment.status === "cancelled"}
                          className="h-8 cursor-pointer border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300 disabled:opacity-40"
                        >
                          <XCircle className="mr-1 h-3.5 w-3.5" />
                          Cancelled
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Footer */}
          <div className="border-t border-white/10 bg-white/[0.02] px-5 py-3">
            <p className="text-xs text-gray-500">
              Showing {appointments.length} appointment records
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyAppointment;
