"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import DynamicInput from "@/components/DynamicInput";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useAppDispatch, useAppSeletor } from "@/services/helper/redux";
import { useRouter } from "next/navigation";
import { verifyEmail } from "@/store/slices/auth.slice";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";
import { VerifyEmailType } from "@/typescript/type/auth.type";
import { verifyEmailSchema } from "@/services/validations/auth.validation";
import { verifyEmailData } from "@/services/json/auth.input";
import { MailCheck, ShieldCheck } from "lucide-react";

const VerifyEmail = () => {
  const { loading } = useAppSeletor((state) => state.auth);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<VerifyEmailType>({
    resolver: yupResolver(verifyEmailSchema),
    defaultValues: {
      email: "",
      otp: "",
    },
  });

  const onSubmit = async (data: VerifyEmailType) => {
    try {
      const response = await dispatch(verifyEmail({ data })).unwrap();

      if (response.success === true) {
        toast.success(response.message);
        router.push("/login");
        reset({
          email: "",
          otp: ""
        });
      }
    } catch (error) {
      toast.error(error as string);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#100c16] px-4 py-10">
      {/* Background Decoration */}
      <div className="fixed top-0 left-0 w-72 h-72 bg-purple-700/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-72 h-72 bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Verification Card */}
      <Card className="relative w-full max-w-md border border-purple-500/20 bg-[#17121f] text-gray-200 shadow-2xl shadow-purple-950/20 p-2">
        <CardHeader className="space-y-4">
          {/* Brand */}
          <div className="flex justify-center">
            <Link href="/" className="text-3xl font-bold text-purple-400">
              MediCare
            </Link>
          </div>

          {/* Verification Icon */}
          <div className="flex justify-center pt-3">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-purple-500/30 bg-purple-500/10">
              <MailCheck className="h-10 w-10 text-purple-400" />
            </div>
          </div>

          {/* Heading */}
          <CardTitle className="text-2xl font-bold text-center text-white">
            Verify Your Email
          </CardTitle>

          <CardDescription className="text-center text-gray-400 leading-6">
            You are almost there! We have sent a verification code to your email
            address. Enter your email and the OTP below to verify your account.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Input Fields */}
            <div className="flex flex-col gap-5">
              {verifyEmailData.map((input) => (
                <DynamicInput<VerifyEmailType>
                  key={input.name}
                  label={input.label}
                  register={register}
                  name={input.name}
                  placeholder={input.placeholder}
                  type={input.type}
                  loading={loading.verifyEmail}
                  error={errors[input.name]?.message}
                  required={input.required}
                  Icon={input.icon}
                />
              ))}
            </div>

            {/* Verify Button */}
            <Button
              type="submit"
              disabled={loading.verifyEmail}
              className="h-12 w-full cursor-pointer bg-purple-700 text-white font-semibold hover:bg-purple-600 transition-all duration-200"
            >
              {loading.verifyEmail ? (
                <Spinner />
              ) : (
                <>
                  <ShieldCheck className="h-5 w-5 mr-2" />
                  Verify Email
                </>
              )}
            </Button>
          </form>

          {/* Additional Information */}
          <div className="mt-6 rounded-xl border border-purple-500/20 bg-purple-500/5 p-4">
            <div className="flex items-start gap-3">
              <MailCheck className="h-5 w-5 text-purple-400 shrink-0 mt-0.5" />

              <p className="text-xs text-gray-400 leading-6">
                Please check your inbox and spam folder for the verification
                code. Make sure you enter the correct email address.
              </p>
            </div>
          </div>
        </CardContent>

        {/* Footer */}
        <div className="px-6 pb-6 text-center">
          <p className="text-sm text-gray-400">
            Already verified your email?{" "}
            <Link
              href="/login"
              className="font-semibold text-purple-400 hover:text-purple-300 transition-colors"
            >
              Login
            </Link>
          </p>

          <p className="text-xs text-gray-500 mt-4">
            Your Health, Our Priority.
          </p>
        </div>
      </Card>
    </div>
  );
};

export default VerifyEmail;
