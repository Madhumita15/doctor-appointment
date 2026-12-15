import type { AxiosError } from "axios";

export const getErrorMessage = (error: unknown): string => {
  if (error && typeof error === "object" && "response" in error) {
    const axiosError = error as AxiosError<{ message?: string }>;
    console.log("axioserror", axiosError)
    return axiosError.response?.data?.message || "Something went wrong";
  }
  return "Something went wrong";
};
