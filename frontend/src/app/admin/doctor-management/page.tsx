"use client";

import { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { Button } from "@/components/ui/button";
import DynamicInput from "@/components/DynamicInput";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { format } from "date-fns";
import { Plus, Trash2, CalendarDays, Clock, Stethoscope } from "lucide-react";

import { doctorSchema } from "@/services/validations/doctor.validation";
import { DoctorInputType, DoctorType } from "@/typescript/type/doctor.type";
import { doctorInputData } from "@/services/json/doctor.input";
import { useAppDispatch, useAppSeletor } from "@/services/helper/redux";
import { createDoctor, getAllDoctors } from "@/store/slices/doctor.slice";
import { toast } from "sonner";

const DoctorManagement = () => {
  const [open, setOpen] = useState(false);

  const { loading, data } = useAppSeletor((state) => state.doctor);
  const dispatch = useAppDispatch();
  console.log("data", data);

  const {
    handleSubmit,
    register,
    reset,
    control,
    formState: { errors },
  } = useForm<DoctorType>({
    resolver: yupResolver(doctorSchema),
    defaultValues: {
      name: "",
      specialization: "",
      fees: 0,
      availableSlots: [
        {
          date: "",
          time: "",
        },
      ],
    },
  });

  // Dynamic available slots
  const { fields, append, remove } = useFieldArray({
    control,
    name: "availableSlots",
  });

  // Handle dialog open/close
  const handleDialogChange = (value: boolean) => {
    setOpen(value);

    if (!value) {
      reset({
        name: "",
        specialization: "",
        fees: 0,
        availableSlots: [
          {
            date: "",
            time: "",
          },
        ],
      });
    }
  };

  // Create doctor
  const onSubmit = async (data: DoctorType) => {
    try {
      const response = await dispatch(createDoctor({ data: data }));

      if (response.payload.success === true) {
        toast.success(response.payload.message);
        reset({
          name: "",
          specialization: "",
          fees: 0,
          availableSlots: [
            {
              date: "",
              time: "",
            },
          ],
        });
        setOpen(false);
      }
    } catch (error) {
      console.error("Failed to create doctor:", error);
      toast.error(error as string);
    } finally {
      reset({
        name: "",
        specialization: "",
        fees: 0,
        availableSlots: [
          {
            date: "",
            time: "",
          },
        ],
      });
      setOpen(false);
    }
  };

  useEffect(() => {
    dispatch(getAllDoctors());
  }, [dispatch]);

  return (
    <>
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Doctor Management</h1>
          <p className="mt-1 text-sm text-slate-400">
            Manage doctors and their available appointment slots.
          </p>
        </div>

        <Button
          type="button"
          onClick={() => setOpen(true)}
          className="bg-purple-700 text-white hover:bg-purple-600"
        >
          <Plus size={18} />
          Create Doctor
        </Button>
      </div>

      {/* Doctors Table */}
      <div className="mt-8 overflow-hidden rounded-xl border border-purple-500/30 bg-slate-950">
        <div className="border-b border-purple-500/30 p-5">
          <h2 className="text-lg font-semibold text-white">All Doctors</h2>
          <p className="mt-1 text-sm text-slate-400">
            View doctors and their available appointment schedules.
          </p>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-purple-500/20 hover:bg-transparent">
                <TableHead className="text-purple-300">Doctor Name</TableHead>
                <TableHead className="text-purple-300">
                  Specialization
                </TableHead>
                <TableHead className="text-purple-300">
                  Available Date
                </TableHead>
                <TableHead className="text-purple-300">
                  Available Time
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {loading.get ? (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="h-24 text-center text-slate-400"
                  >
                    Loading doctors...
                  </TableCell>
                </TableRow>
              ) : data?.length > 0 ? (
                data.map((doctor: DoctorType & { _id: string }) =>
                  doctor.availableSlots.map((slot, index) => (
                    <TableRow
                      key={`${doctor._id}-${slot._id || index}`}
                      className="border-purple-500/10 hover:bg-purple-500/5"
                    >
                      <TableCell className="font-medium text-white">
                        {doctor.name}
                      </TableCell>

                      <TableCell>
                        <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300">
                          {doctor.specialization}
                        </span>
                      </TableCell>

                      <TableCell className="text-slate-300">
                        {format(new Date(slot.date), "dd MMM yyyy")}
                      </TableCell>

                      <TableCell className="text-slate-300">
                        {format(
                          new Date(`2000-01-01T${slot.time}:00`),
                          "hh:mm a",
                        )}
                      </TableCell>
                    </TableRow>
                  )),
                )
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="h-24 text-center text-slate-400"
                  >
                    No doctors found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Create Doctor Dialog */}
      <Dialog open={open} onOpenChange={handleDialogChange}>
        <DialogContent className="max-h-[90vh] overflow-y-auto border border-purple-500/30 bg-slate-950 text-white sm:max-w-2xl">
          <DialogHeader>
            <div className="mb-2 flex size-12 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-700/20">
              <Stethoscope className="text-purple-400" size={25} />
            </div>

            <DialogTitle className="text-xl font-bold text-white">
              Create New Doctor
            </DialogTitle>

            <DialogDescription className="text-slate-400">
              Add doctor information and configure available appointment slots.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-6">
            {/* Doctor Information */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-purple-300">
                Doctor Information
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">
                {doctorInputData.map((input) => (
                  <div
                    key={input.name}
                    className={input.name === "name" ? "sm:col-span-2" : ""}
                  >
                    <DynamicInput<DoctorInputType>
                      label={input.label}
                      register={register}
                      name={input.name}
                      placeholder={input.placeholder}
                      type={input.type}
                      loading={loading.create}
                      error={errors[input.name]?.message}
                      required={input.required}
                      Icon={input.icon}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Available Slots */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-purple-300">
                    Available Appointment Slots
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Add the dates and times when this doctor is available.
                  </p>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    append({
                      date: "",
                      time: "",
                    })
                  }
                  className="border-purple-500/30 bg-purple-700/20 text-purple-300 hover:bg-purple-700/40 hover:text-white"
                >
                  <Plus size={16} />
                  Add Slot
                </Button>
              </div>

              <div className="space-y-3">
                {fields.map((field, index) => (
                  <div
                    key={field.id}
                    className="rounded-xl border border-purple-500/30 bg-purple-700/20 p-4"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-sm font-medium text-white">
                        Slot {index + 1}
                      </p>

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        disabled={fields.length === 1 || loading.create}
                        onClick={() => remove(index)}
                        className="text-red-400 hover:bg-red-500/10 hover:text-red-300"
                      >
                        <Trash2 size={17} />
                      </Button>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      {/* Date */}
                      <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
                          <CalendarDays size={16} className="text-purple-400" />
                          Appointment Date
                          <span className="text-red-400">*</span>
                        </label>

                        <input
                          type="date"
                          disabled={loading.create}
                          {...register(`availableSlots.${index}.date`)}
                          className="h-11 w-full rounded-lg border border-purple-500/30 bg-slate-900 px-3 text-sm text-white outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 disabled:opacity-50"
                        />

                        {errors.availableSlots?.[index]?.date && (
                          <p className="text-xs text-red-400">
                            {errors.availableSlots[index]?.date?.message}
                          </p>
                        )}
                      </div>

                      {/* Time */}
                      <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
                          <Clock size={16} className="text-purple-400" />
                          Appointment Time
                          <span className="text-red-400">*</span>
                        </label>

                        <input
                          type="time"
                          disabled={loading.create}
                          {...register(`availableSlots.${index}.time`)}
                          className="h-11 w-full rounded-lg border border-purple-500/30 bg-slate-900 px-3 text-sm text-white outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 disabled:opacity-50"
                        />

                        {errors.availableSlots?.[index]?.time && (
                          <p className="text-xs text-red-400">
                            {errors.availableSlots[index]?.time?.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {errors.availableSlots?.message && (
                <p className="text-sm text-red-400">
                  {errors.availableSlots.message}
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-col-reverse gap-3 border-t border-purple-500/30 pt-5 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                disabled={loading.create}
                onClick={() => handleDialogChange(false)}
                className="border-purple-500/30 bg-transparent text-slate-300 hover:bg-purple-700/20 hover:text-white"
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={loading.create}
                className="bg-purple-700 text-white hover:bg-purple-600"
              >
                {loading.create ? "Creating..." : "Create Doctor"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default DoctorManagement;
