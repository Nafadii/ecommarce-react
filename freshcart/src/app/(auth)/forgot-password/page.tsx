"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ForgotPasswordInput,
  forgotPasswordSchema,
  ResetPasswordInput,
  resetPasswordSchema,
  VerifyCodeInput,
  verifyCodeSchema,
} from "@/schemas/auth.schema";
import { authService } from "@/services/auth.service";
import { setCookie } from "cookies-next";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [savedEmail, setSavedEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Form Step 1
  const emailForm = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  // Form Step 2
  const codeForm = useForm<VerifyCodeInput>({
    resolver: zodResolver(verifyCodeSchema),
  });

  // Form Step 3
  const resetForm = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const handleSendEmail = async (data: ForgotPasswordInput) => {
    setIsLoading(true);
    try {
      const res = await authService.forgotPassword(data);
      toast.success(res.message || "Reset code sent to your email");
      setSavedEmail(data.email);
      resetForm.setValue("email", data.email);
      setStep(2);
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : "Email not found");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyCode = async (data: VerifyCodeInput) => {
    setIsLoading(true);
    try {
      await authService.verifyResetCode(data);
      toast.success("Code verified! Set your new password.");
      setStep(3);
    } catch (error: unknown) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Invalid or expired reset code",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (data: ResetPasswordInput) => {
    setIsLoading(true);
    try {
      const res = await authService.resetPassword(data);
      if (res.token) {
        setCookie("userToken", res.token, { maxAge: 60 * 60 * 24 * 7 });
        window.dispatchEvent(new Event("auth-change"));
        toast.success("Password reset successfully!");
        router.push("/");
      }
    } catch (error: unknown) {
      toast.error(
        error instanceof Error ? error.message : "Failed to reset password",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 mb-6">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full ${
                s <= step ? "bg-green-600" : "bg-gray-200"
              }`}
            />
          ))}
        </div>

        {step === 1 && (
          <form
            onSubmit={emailForm.handleSubmit(handleSendEmail)}
            className="space-y-4"
          >
            <h1 className="text-xl font-bold text-gray-900">Forgot Password</h1>
            <p className="text-sm text-gray-500">
              Enter your email to receive a reset code.
            </p>
            <div>
              <input
                {...emailForm.register("email")}
                type="email"
                placeholder="you@example.com"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
              />
              {emailForm.formState.errors.email && (
                <p className="text-red-500 text-xs mt-1">
                  {emailForm.formState.errors.email.message}
                </p>
              )}
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-lg flex justify-center"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                "Send Reset Code"
              )}
            </button>
          </form>
        )}

        {step === 2 && (
          <form
            onSubmit={codeForm.handleSubmit(handleVerifyCode)}
            className="space-y-4"
          >
            <h1 className="text-xl font-bold text-gray-900">
              Verify Reset Code
            </h1>
            <p className="text-sm text-gray-500">
              Enter the code sent to {savedEmail}
            </p>
            <div>
              <input
                {...codeForm.register("resetCode")}
                type="text"
                placeholder="Enter 6-digit code"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
              />
              {codeForm.formState.errors.resetCode && (
                <p className="text-red-500 text-xs mt-1">
                  {codeForm.formState.errors.resetCode.message}
                </p>
              )}
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-lg flex justify-center"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                "Verify Code"
              )}
            </button>
          </form>
        )}

        {step === 3 && (
          <form
            onSubmit={resetForm.handleSubmit(handleResetPassword)}
            className="space-y-4"
          >
            <h1 className="text-xl font-bold text-gray-900">Reset Password</h1>
            <p className="text-sm text-gray-500">
              Create a new password for your account.
            </p>
            <div>
              <input
                {...resetForm.register("email")}
                type="email"
                readOnly
                className="w-full px-3 py-2 border border-gray-200 bg-gray-50 rounded-lg text-gray-500"
              />
            </div>
            <div>
              <input
                {...resetForm.register("newPassword")}
                type="password"
                placeholder="New password"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
              />
              {resetForm.formState.errors.newPassword && (
                <p className="text-red-500 text-xs mt-1">
                  {resetForm.formState.errors.newPassword.message}
                </p>
              )}
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-lg flex justify-center"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                "Save New Password"
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
