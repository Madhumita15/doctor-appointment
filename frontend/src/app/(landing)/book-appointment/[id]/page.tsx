"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { format } from "date-fns";

import { useAppDispatch, useAppSeletor } from "@/services/helper/redux";
import { getDoctorById } from "@/store/slices/doctor.slice";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import {
  Stethoscope,
  CalendarDays,
  Clock,
  IndianRupee,
  UserRound,
  CalendarCheck,
  Loader2,
  HeartPulse,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { createDoctorAppointment } from "@/store/slices/appointment.slice";
import { toast } from "sonner";

const Bookappointment = () => {
  const { id } = useParams<{ id: string }>();
  const [isSlotDialogOpen, setIsSlotDialogOpen] = useState(false);

  const [dialogSelectedSlot, setDialogSelectedSlot] = useState<{
    date: string;
    time: string;
  } | null>(null);

  const { loading, doctorById, error } = useAppSeletor((state) => state.doctor);
  const {loading: appointmentLoading} = useAppSeletor((state)=> state.appointment)

  const dispatch = useAppDispatch();

  const [selectedSlot, setSelectedSlot] = useState<{
    date: string;
    time: string;
  } | null>(null);

  useEffect(() => {
    if (id) {
      dispatch(getDoctorById({ doctorId: id }));
      setSelectedSlot(null);
    }
  }, [dispatch, id]);

  // Open dialog
  const handleOpenSlotDialog = () => {
    setDialogSelectedSlot(selectedSlot);
    setIsSlotDialogOpen(true);
  };

  // Confirm selected slot inside dialog
  const handleSelectSlot = () => {
    if (!dialogSelectedSlot) return;

    setSelectedSlot(dialogSelectedSlot);
    setIsSlotDialogOpen(false);
  };

  // Handle appointment confirmation
  const handleConfirmAppointment = async() => {
    if (!selectedSlot || !doctorById) return;

    const appointmentData = {
      doctorId: doctorById._id,
      date: selectedSlot.date,
      time: selectedSlot.time,
    };

    console.log("Appointment Data:", appointmentData);

    try{
        const response = await dispatch(createDoctorAppointment({data: appointmentData}))
       
        if(response.payload.success === true){
             toast.success(response.payload.message)
            setIsSlotDialogOpen(false)
            setDialogSelectedSlot({
                date: "",
                time: ""
            })
            setSelectedSlot({
                date: "",
                time: ""

            })

        }else{
            toast.error(response.payload.message)
        }
        console.log("response", response)

    }catch(error){
        toast.error(error as string)
        console.log(error)
    }
  };

  // API error handling
  const doctorError =
    typeof error === "string"
      ? error
      : error &&
          typeof error === "object" &&
          "message" in error &&
          typeof error.message === "string"
        ? error.message
        : null;

  const isDoctorFound = doctorById && doctorById._id === id;

  return (
    <div className="min-h-screen space-y-8 bg-[#090510] p-4 text-white sm:p-6 lg:p-8">
      {/* Page Header */}
      <div className="rounded-2xl border border-purple-500/20 bg-gradient-to-br from-[#2E1450] via-[#1D1030] to-[#10091A] p-6 sm:p-8">
        <Badge className="mb-4 border border-purple-400/20 bg-purple-500/10 text-purple-300 hover:bg-purple-500/10">
          <HeartPulse className="mr-2 size-3" />
          Medicare Healthcare
        </Badge>

        <h1 className="text-2xl font-bold sm:text-3xl">
          Book Your Appointment
        </h1>

        <p className="mt-2 max-w-xl text-sm leading-6 text-purple-200/60">
          Choose your preferred available appointment slot and confirm your
          booking with our specialist.
        </p>
      </div>

      {/* Doctor Information */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold">Doctor Information</h2>
          <p className="mt-1 text-sm text-slate-400">
            Review your selected doctors information.
          </p>
        </div>

        {/* Loading */}
        {loading.getById ? (
          <Card className="flex min-h-64 items-center justify-center border-purple-500/20 bg-[#160D24]">
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="size-9 animate-spin text-purple-400" />
              <p className="text-sm text-slate-400">
                Fetching doctor information...
              </p>
            </div>
          </Card>
        ) : doctorError ? (
          /* Error */
          <Card className="border-red-500/20 bg-[#160D24]">
            <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
              <AlertCircle className="size-10 text-red-400" />
              <h3 className="font-semibold">Unable to Load Doctor</h3>
              <p className="text-sm text-red-300">{doctorError}</p>
            </CardContent>
          </Card>
        ) : !isDoctorFound ? (
          /* Doctor Not Found */
          <Card className="border-purple-500/20 bg-[#160D24]">
            <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
              <Stethoscope className="size-10 text-purple-400" />
              <h3 className="text-lg font-semibold">Doctor Not Found</h3>
              <p className="text-sm text-slate-400">
                We couldnt find a doctor with this ID. Please select a valid
                doctor.
              </p>
            </CardContent>
          </Card>
        ) : (
          /* Doctor Details Card */
          <Card className="overflow-hidden border-purple-500/20 bg-[#160D24] text-white">
            <CardHeader className="border-b border-purple-500/10 bg-purple-500/5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <div className="flex size-16 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-500/10">
                    <UserRound className="size-8 text-purple-400" />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold">Dr. {doctorById.name}</h3>
                    <Badge className="mt-2 border border-purple-400/20 bg-purple-500/10 text-purple-300 hover:bg-purple-500/10">
                      {doctorById.specialization}
                    </Badge>
                  </div>
                </div>

                <Badge className="w-fit border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/10">
                  <CheckCircle2 className="mr-1 size-3" />
                  Specialist
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-6 p-5 sm:p-6">
              {/* Fees and Slots */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-purple-500/15 bg-[#10091A] p-4">
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <IndianRupee className="size-4 text-purple-400" />
                    Consultation Fees
                  </div>
                  <p className="mt-2 text-2xl font-bold">₹{doctorById.fees}</p>
                </div>

                <div className="rounded-xl border border-purple-500/15 bg-[#10091A] p-4">
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <CalendarCheck className="size-4 text-purple-400" />
                    Available Slots
                  </div>
                  <p className="mt-2 text-2xl font-bold">
                    {doctorById.availableSlots?.length || 0}
                  </p>
                </div>
              </div>

              {/* Available Schedule */}

              <div className="space-y-4">
                <div>
                  <h4 className="flex items-center gap-2 font-semibold">
                    <CalendarDays className="size-5 text-purple-400" />
                    Available Appointment Schedule
                  </h4>

                  <p className="mt-1 text-sm text-slate-400">
                    Select your preferred appointment date and time.
                  </p>
                </div>

                {doctorById.availableSlots?.length > 0 ? (
                  <div className="rounded-xl border border-purple-500/20 bg-[#10091A] p-5">
                    {selectedSlot ? (
                      <div className="mb-4">
                        <Badge className="mb-3 border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                          Selected Slot
                        </Badge>

                        <div className="flex flex-wrap gap-4 text-sm">
                          <span className="flex items-center gap-2">
                            <CalendarDays className="size-4 text-purple-400" />
                            {format(new Date(selectedSlot.date), "dd MMM yyyy")}
                          </span>

                          <span className="flex items-center gap-2">
                            <Clock className="size-4 text-purple-400" />
                            {format(
                              new Date(`2000-01-01T${selectedSlot.time}:00`),
                              "hh:mm a",
                            )}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <p className="mb-4 text-sm text-slate-400">
                        You havent selected an appointment slot yet.
                      </p>
                    )}

                    <Button
                      type="button"
                      onClick={handleOpenSlotDialog}
                      className="w-full bg-purple-700 text-white hover:bg-purple-600 sm:w-auto"
                    >
                      <CalendarDays className="mr-2 size-4" />
                      {selectedSlot
                        ? "Change Appointment Slot"
                        : "Choose Appointment Slot"}
                    </Button>
                  </div>
                ) : (
                  <p className="rounded-xl border border-purple-500/10 bg-[#10091A] p-5 text-center text-sm text-slate-400">
                    No appointment slots are currently available.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </section>

      {/* Appointment Confirmation Card */}
      {isDoctorFound && !loading.getById && !doctorError && (
        <Card className="border-purple-500/20 bg-[#160D24] text-white shadow-lg shadow-purple-950/10">
          <CardHeader className="border-b border-purple-500/10">
            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-xl bg-purple-500/10">
                <CalendarCheck className="size-6 text-purple-400" />
              </div>

              <div>
                <h2 className="text-lg font-semibold">
                  Appointment Confirmation
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Review your selected schedule before confirming.
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-5 p-5 sm:p-6">
            {selectedSlot ? (
              <div className="rounded-xl border border-purple-500/20 bg-[#10091A] p-4">
                <Badge className="mb-4 border border-purple-400/20 bg-purple-500/10 text-purple-300">
                  Selected Appointment
                </Badge>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-slate-500">Appointment Date</p>
                    <p className="mt-2 flex items-center gap-2 font-semibold">
                      <CalendarDays className="size-4 text-purple-400" />
                      {format(new Date(selectedSlot.date), "dd MMMM yyyy")}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Appointment Time</p>
                    <p className="mt-2 flex items-center gap-2 font-semibold">
                      <Clock className="size-4 text-purple-400" />
                      {format(
                        new Date(`2000-01-01T${selectedSlot.time}:00`),
                        "hh:mm a",
                      )}
                    </p>
                  </div>
                </div>

                <div className="mt-5 border-t border-purple-500/10 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">
                      Total Consultation Fee
                    </span>
                    <span className="text-xl font-bold text-purple-300">
                      ₹{doctorById.fees}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-purple-500/30 bg-purple-500/5 p-6 text-center">
                <CalendarDays className="mx-auto mb-3 size-8 text-purple-400" />
                <p className="font-medium">No Appointment Slot Selected</p>
                <p className="mt-1 text-sm text-slate-400">
                  Please select an available date and time above.
                </p>
              </div>
            )}

            <Button
              type="button"
              disabled={!selectedSlot || appointmentLoading.create}
              onClick={handleConfirmAppointment}
              className="h-12 w-full bg-purple-700 font-semibold text-white hover:bg-purple-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <CalendarCheck className="mr-2 size-4" />
              Confirm Appointment
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Appointment Slot Selection Dialog */}
      <Dialog open={isSlotDialogOpen} onOpenChange={setIsSlotDialogOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto border-purple-500/20 bg-[#160D24] text-white sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <CalendarDays className="size-5 text-purple-400" />
              Select Appointment Slot
            </DialogTitle>

            <DialogDescription className="text-slate-400">
              Choose an available date and time for your consultation with Dr.{" "}
              {doctorById?.name}.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 py-3">
            {/* Available Slots */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-purple-300">
                Available Dates & Times
              </h4>

              <div className="grid gap-3 sm:grid-cols-2">
                {doctorById?.availableSlots?.map((slot) => {
                  const isSelected =
                    dialogSelectedSlot?.date === slot.date &&
                    dialogSelectedSlot?.time === slot.time;

                  return (
                    <button
                      key={slot._id}
                      type="button"
                      onClick={() =>
                        setDialogSelectedSlot({
                          date: slot.date,
                          time: slot.time,
                        })
                      }
                      className={`rounded-xl border p-4 text-left transition-all ${
                        isSelected
                          ? "border-purple-400 bg-purple-500/15 ring-2 ring-purple-500/20"
                          : "border-purple-500/20 bg-[#10091A] hover:border-purple-400/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2 text-sm font-medium">
                          <CalendarDays className="size-4 text-purple-400" />
                          {format(new Date(slot.date), "dd MMM yyyy")}
                        </span>

                        {isSelected && (
                          <CheckCircle2 className="size-4 text-purple-400" />
                        )}
                      </div>

                      <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-purple-300">
                        <Clock className="size-4" />
                        {format(
                          new Date(`2000-01-01T${slot.time}:00`),
                          "hh:mm a",
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Slot Preview */}
            {dialogSelectedSlot && (
              <div className="rounded-xl border border-purple-500/20 bg-purple-500/5 p-4">
                <p className="mb-3 text-sm font-semibold text-purple-300">
                  Your Selected Appointment
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-slate-500">Date</p>
                    <p className="mt-1 text-sm font-medium">
                      {format(new Date(dialogSelectedSlot.date), "dd MMM yyyy")}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Time</p>
                    <p className="mt-1 text-sm font-medium">
                      {format(
                        new Date(`2000-01-01T${dialogSelectedSlot.time}:00`),
                        "hh:mm a",
                      )}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsSlotDialogOpen(false)}
              className="border-purple-500/30 bg-transparent text-white hover:bg-purple-500/10 hover:text-white"
            >
              Cancel
            </Button>

            <Button
              type="button"
              disabled={!dialogSelectedSlot}
              onClick={handleSelectSlot}
              className="bg-purple-700 text-white hover:bg-purple-600 disabled:opacity-40"
            >
              <CheckCircle2 className="mr-2 size-4" />
              Confirm Selection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Bookappointment;
