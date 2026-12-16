
"use client";

import { useAppDispatch, useAppSeletor } from "@/services/helper/redux";
import { getAllDoctorAppointments } from "@/store/slices/appointment.slice";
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
} from "lucide-react";

const AllAppointment = () => {
  const { loading, data, error } = useAppSeletor(
    (state) => state.appointment
  );

  const dispatch = useAppDispatch();

  const fetchAppointments = () => {
    dispatch(getAllDoctorAppointments());
  };

  useEffect(() => {
    fetchAppointments();
  }, [dispatch]);

  const appointments = Array.isArray(data) ? data : [];

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(":").map(Number);
    const date = new Date();
    date.setHours(hours, minutes);

    return format(date, "hh:mm a");
  };

  return (
    <div className="min-h-screen space-y-7 bg-[#09090f] p-4 text-gray-100 md:p-7">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-purple-400">
            <CalendarCheck size={20} />
            <span className="text-sm font-semibold tracking-wide">
              MEDICARE MANAGEMENT
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
            All Appointments
          </h1>

          <p className="text-sm text-gray-400">
            Manage and monitor all patient appointments.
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
            Loading appointments...
          </p>
        </div>
      ) : error.get ? (
        /* Error */
        <div className="flex min-h-[300px] flex-col items-center justify-center gap-4 rounded-2xl border border-red-500/20 bg-[#11111b] p-6">
          <div className="rounded-full border border-red-500/20 bg-red-500/10 p-4">
            <CalendarDays className="h-8 w-8 text-red-400" />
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
            <RefreshCw className="mr-2 h-4 w-4" />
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
              No Appointments Found
            </h3>
            <p className="mt-1 text-sm text-gray-400">
              There are currently no appointments to display.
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
                Appointment Records
              </h2>
              <p className="mt-1 text-xs text-gray-400">
                Complete list of scheduled appointments
              </p>
            </div>

            <Badge className="w-fit border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-purple-400 hover:bg-purple-500/10">
              {appointments.length} Total Appointments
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
                     Patient Name
                  </TableHead>
                  <TableHead className="font-semibold text-purple-300">
                   Doctor Specialization
                  </TableHead>
                  <TableHead className="font-semibold text-purple-300">
                    Doctor Name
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
                      {appointment.userId.name}
                    </TableCell>

                    <TableCell className="font-mono text-xs text-gray-400">
                      {appointment.doctorId.specialization}
                    </TableCell>

                    <TableCell className="font-mono text-xs text-gray-400">
                      {appointment.doctorId.name}
                    </TableCell>

                    <TableCell className="whitespace-nowrap font-medium text-gray-200">
                      {format(
                        new Date(appointment.date),
                        "dd MMM yyyy"
                      )}
                    </TableCell>

                    <TableCell className="whitespace-nowrap font-medium text-gray-200">
                      {formatTime(appointment.time)}
                    </TableCell>

                    <TableCell>
                      <Badge
                        className={
                          appointment.status === "booked"
                            ? "border border-purple-500/20 bg-purple-500/10 text-purple-400 hover:bg-purple-500/10"
                            : "border border-white/10 bg-white/5 text-gray-400 hover:bg-white/5"
                        }
                      >
                        {appointment.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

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

export default AllAppointment;
