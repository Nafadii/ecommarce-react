import { apiFetch } from "@/lib/api";
import {
  ChangePasswordInput,
  ForgotPasswordInput,
  LoginInput,
  RegisterInput,
  ResetPasswordInput,
  VerifyCodeInput,
} from "@/schemas/auth.schema";

interface AuthResponse {
  message: string;
  user?: {
    name: string;
    email: string;
    role: string;
  };
  token?: string;
}

export const authService = {
  // 1. Register
  register: (data: RegisterInput) =>
    apiFetch<AuthResponse>("/auth/signup", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // 2. Login
  login: (data: LoginInput) =>
    apiFetch<AuthResponse>("/auth/signin", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // 3. Forgot Password - Step 1: Send Email
  forgotPassword: (data: ForgotPasswordInput) =>
    apiFetch<{ statusMsg: string; message: string }>("/auth/forgotPasswords", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // 4. Forgot Password - Step 2: Verify Reset Code
  verifyResetCode: (data: VerifyCodeInput) =>
    apiFetch<{ status: string }>("/auth/verifyResetCode", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // 5. Forgot Password - Step 3: Reset Password
  resetPassword: (data: ResetPasswordInput) =>
    apiFetch<{ token: string }>("/auth/resetPassword", {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  // 6. Change Logged-in User Password (Requires Token)
  changePassword: (data: ChangePasswordInput) =>
    apiFetch<AuthResponse>("/users/changeMyPassword", {
      method: "PUT",
      body: JSON.stringify(data),
      requiresAuth: true,
    }),

    updateUserData: (data: { name: string; email: string; phone: string }) =>
    apiFetch<{ message: string; user: { name: string; email: string; phone: string } }>("/users/updateMe/", {
      method: "PUT",
      body: JSON.stringify(data),
      requiresAuth: true,
    }),

  getAddresses: () =>
    apiFetch<{ status: string; data: Array<{ _id: string; name: string; details: string; phone: string; city: string }> }>(
      "/addresses",
      { requiresAuth: true }
    ),

  addAddress: (data: { name: string; details: string; phone: string; city: string }) =>
    apiFetch<{ status: string; message: string; data: Array<{ _id: string; name: string; details: string; phone: string; city: string }> }>(
      "/addresses",
      {
        method: "POST",
        body: JSON.stringify(data),
        requiresAuth: true,
      }
    ),

  deleteAddress: (addressId: string) =>
    apiFetch<{ status: string; message: string }>(`/addresses/${addressId}`, {
      method: "DELETE",
      requiresAuth: true,
    }),
};