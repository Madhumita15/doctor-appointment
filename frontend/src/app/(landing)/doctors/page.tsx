"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSeletor } from "@/services/helper/redux";
import { getAllDoctors } from "@/store/slices/doctor.slice";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import {
  Stethoscope,
  CalendarDays,
  Clock,
  IndianRupee,
  ArrowRight,
  Loader2,
  HeartPulse,
  UserRound,
  CalendarCheck,
} from "lucide-react";

import { format } from "date-fns";

const DoctorList = () => {
  const { data, loading } = useAppSeletor((state) => state.doctor);
  const dispatch = useAppDispatch();
  const router = useRouter();

  useEffect(() => {
    dispatch(getAllDoctors());
  }, [dispatch]);

  const handleAppointment = (doctorId: string) => {
    router.push(`/book-appointment/${doctorId}`);
  };

  return (
    <div className="min-h-screen space-y-8 bg-[#080d1b] p-4 text-white sm:p-6 lg:p-8">
      {/* Page Header */}
      <div className="relative overflow-hidden rounded-2xl border border-purple-500/20 bg-gradient-to-br from-[#2E1450] via-[#1D1030] to-[#10091A] p-6 sm:p-8">
        <div className="absolute -right-10 -top-16 size-56 rounded-full bg-indigo-600/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <Badge className="mb-4 border border-indigo-400/20 bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500/10">
              <HeartPulse className="mr-2 size-3" />
              Medicare Healthcare
            </Badge>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Find Your Specialist
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
              Connect with experienced medical professionals and schedule your
              appointment at a time that works best for you.
            </p>
          </div>

          <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-500/10">
            <Stethoscope className="size-8 text-indigo-400" />
          </div>
        </div>
      </div>

      {/* Section Heading */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-semibold text-white">
            Available Doctors
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Explore specialists and their available appointment schedules.
          </p>
        </div>

        {!loading.get && (
          <Badge
            variant="outline"
            className="w-fit border-indigo-500/30 bg-indigo-500/10 px-3 py-1.5 text-indigo-300"
          >
            {data?.length || 0} Doctors Available
          </Badge>
        )}
      </div>

      {/* Loading State */}
      {loading.get ? (
        <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-xl border border-slate-800 bg-[#10182a]">
          <Loader2 className="size-8 animate-spin text-indigo-400" />
          <p className="text-sm text-slate-400">Finding available doctors...</p>
        </div>
      ) : data?.length > 0 ? (
        /* Doctor Cards */
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {data.map((doctor) => (
            <Card
              key={doctor._id}
              className="group overflow-hidden border border-slate-800 bg-[#111a2d] text-white shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/50"
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-indigo-400/20 bg-indigo-500/10">
                    <UserRound className="size-7 text-indigo-400" />
                  </div>

                  <Badge className="border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/10">
                    Available
                  </Badge>
                </div>

                <div className="pt-3">
                  <h3 className="text-lg font-semibold tracking-tight">
                    Dr. {doctor.name}
                  </h3>

                  <Badge
                    variant="outline"
                    className="mt-2 border-indigo-500/30 bg-indigo-500/5 text-indigo-300"
                  >
                    {doctor.specialization}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-5">
                {/* Consultation Fee */}
                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0b1324] p-3">
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <IndianRupee className="size-4 text-indigo-400" />
                    Consultation Fee
                  </div>

                  <span className="text-lg font-bold text-white">
                    ₹{doctor.fees}
                  </span>
                </div>

                {/* Available Slots */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CalendarCheck className="size-4 text-indigo-400" />
                    <h4 className="text-sm font-semibold text-slate-200">
                      Available Appointment Slots
                    </h4>
                  </div>

                  {doctor.availableSlots?.length > 0 ? (
                    <div className="space-y-2">
                      {doctor.availableSlots.map((slot, index) => (
                        <div
                          key={slot._id || index}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#0b1324] px-3 py-2.5"
                        >
                          <div className="flex items-center gap-2 text-sm text-slate-300">
                            <CalendarDays className="size-4 text-slate-500" />
                            {format(new Date(slot.date), "dd MMM yyyy")}
                          </div>

                          <div className="flex items-center gap-2 text-sm font-medium text-indigo-300">
                            <Clock className="size-4" />
                            {format(
                              new Date(`2000-01-01T${slot.time}:00`),
                              "hh:mm a",
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="rounded-lg bg-[#0b1324] p-3 text-center text-sm text-slate-500">
                      No appointment slots available.
                    </p>
                  )}
                </div>

                {/* Appointment Button */}
                <Button
                  disabled={!doctor.availableSlots?.length}
                  onClick={() => handleAppointment(doctor._id)}
                  className="w-full bg-purple-700 text-white transition-colors hover:bg-purple-600 disabled:opacity-50"
                >
                  Book Appointment
                  <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-[#111a2d] p-8 text-center">
          <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-indigo-500/10">
            <Stethoscope className="size-8 text-indigo-400" />
          </div>

          <h3 className="text-lg font-semibold text-white">
            No Doctors Available
          </h3>

          <p className="mt-2 max-w-sm text-sm text-slate-400">
            We couldnt find any doctors right now. Please check back later for
            available specialists.
          </p>
        </div>
      )}
    </div>
  );
};

export default DoctorList;
