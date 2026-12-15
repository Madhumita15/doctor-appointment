
"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Textarea } from "./ui/textarea";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "./ui/button";
import { FieldValues } from "react-hook-form";
import { DynamicInputInterface } from "@/typescript/interface/input.interface";

const DynamicInput = <T extends FieldValues>({
  label,
  name,
  type = "text",
  register,
  error,
  required,
  loading,
  placeholder,
  Icon,
}: DynamicInputInterface<T>) => {
  const [viewPassword, setViewPassword] = useState(false);

  const isPassword = type === "password";

  const inputClassName = `h-12 rounded-lg border bg-[#100c16] text-gray-200 border-purple-900/50 placeholder:text-gray-500 transition-all duration-200 hover:border-purple-500/60 focus-visible:border-purple-500 focus-visible:ring-2 focus-visible:ring-purple-500/30 ${
    Icon ? "pl-10" : ""
  } ${isPassword ? "pr-12" : ""} ${
    error ? "border-red-500/70 focus-visible:border-red-500" : ""
  }`;

  return (
    <div className="space-y-2">

      {/* Label */}
      <Label className="text-sm font-medium text-gray-300">
        {label}

        {required && (
          <span className="ml-1 text-purple-400">*</span>
        )}
      </Label>

      {/* Input Fields */}
      {(type === "text" || type === "email" || type === "number" || isPassword) ? (
        <div className="relative">

          {/* Input Icon */}
          {Icon && (
            <Icon className="absolute left-3 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-purple-400" />
          )}

          <Input
            disabled={loading}
            placeholder={placeholder}
            type={isPassword ? (viewPassword ? "text" : "password") : type}
            {...register(name)}
            className={inputClassName}
          />

          {/* Password Visibility */}
          {isPassword && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              disabled={loading}
              aria-label={viewPassword ? "Hide password" : "Show password"}
              className="absolute right-1 top-1/2 h-9 w-9 -translate-y-1/2 cursor-pointer text-gray-400 hover:bg-purple-500/10 hover:text-purple-400"
              onClick={() => setViewPassword(!viewPassword)}
            >
              {viewPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </Button>
          )}

        </div>
      ) : (
        /* Textarea */
        <Textarea
          disabled={loading}
          placeholder={placeholder}
          rows={3}
          {...register(name)}
          className={`min-h-28 rounded-lg border border-purple-900/50 bg-[#100c16] text-gray-200 placeholder:text-gray-500 hover:border-purple-500/60 focus-visible:border-purple-500 focus-visible:ring-2 focus-visible:ring-purple-500/30 ${
            error ? "border-red-500/70" : ""
          }`}
        />
      )}

      {/* Validation Error */}
      {error && (
        <p className="flex items-center gap-1 text-xs font-medium text-red-400">
          {error}
        </p>
      )}

    </div>
  );
};

export default DynamicInput;