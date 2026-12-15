
"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import DynamicInput from "@/components/DynamicInput";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useAppDispatch, useAppSeletor } from "@/services/helper/redux";
import { useRouter } from "next/navigation";
import { registerThunk } from "@/store/slices/auth.slice";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";
import { RegisterType } from "@/typescript/type/auth.type";
import { registerSchema } from "@/services/validations/auth.validation";
import { registerInputData } from "@/services/json/auth.input";


const Register = () => {
  const { loading } = useAppSeletor((state) => state.auth);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<RegisterType>({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      email: "",
      password: "",
      name: "",
    },
  });

  const onSubmit = async (data: RegisterType) => {
    try {
      const response = await dispatch(registerThunk({ data })).unwrap();
      console.log(response)

      if (response.success === true) {
        toast.success(response.message)
        router.push("/verify-email");
        reset({
            name: "",
            email: "",
            password: ""
        })
      }
    } catch (error) {
      console.log(error)
      toast.error(error as string);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#100c16] px-4 py-10">

      {/* Background Decoration */}
      <div className="fixed top-0 left-0 w-72 h-72 bg-purple-700/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-72 h-72 bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Register Card */}
      <Card className="relative w-full max-w-md border border-purple-500/20 bg-[#17121f] text-gray-200 shadow-2xl shadow-purple-950/20 p-2">

        <CardHeader className="space-y-3">

          {/* Brand */}
          <div className="flex justify-center mb-3">
            <Link href="/" className="text-3xl font-bold text-purple-400">
              MediCare
            </Link>
          </div>

          <CardTitle className="text-2xl font-bold text-center text-white">
            Create Your Account
          </CardTitle>

          <CardDescription className="text-center text-gray-400">
            Register with MediCare and take the first step towards better healthcare.
          </CardDescription>

          <CardAction className="mx-auto">
            <p className="text-sm text-gray-400">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-purple-400 hover:text-purple-300 transition-colors"
              >
                Login
              </Link>
            </p>
          </CardAction>

        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

            <div className="flex flex-col gap-5">
              {registerInputData.map((input) => (
                <DynamicInput<RegisterType>
                  key={input.name}
                  label={input.label}
                  register={register}
                  name={input.name}
                  placeholder={input.placeholder}
                  type={input.type}
                  loading={loading.register}
                  error={errors[input.name]?.message}
                  required={input.required}
                  Icon={input.icon}
                />
              ))}
            </div>

            <Button
              type="submit"
              disabled={loading.register}
              className="h-12 w-full cursor-pointer bg-purple-700 text-white font-semibold hover:bg-purple-600 transition-all duration-200"
            >
              {loading.register ? <Spinner /> : "Create Account"}
            </Button>

          </form>
        </CardContent>

        <div className="px-6 pb-6 text-center">
          <p className="text-xs text-gray-500">
            Your Health, Our Priority.
          </p>
        </div>

      </Card>
    </div>
  );
};

export default Register;
