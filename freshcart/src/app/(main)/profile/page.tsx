"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { authService } from "@/services/auth.service";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { setCookie } from "cookies-next";
import { toast } from "sonner";
import {
  KeyRound,
  Loader2,
  MapPin,
  Plus,
  Trash2,
  UserCheck,
} from "lucide-react";

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(6, "Current password is required"),
    password: z.string().min(6, "New password must be at least 6 characters"),
    rePassword: z.string(),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

const addressSchema = z.object({
  name: z.string().min(2, "Label is required (e.g. Home, Work)"),
  city: z.string().min(2, "City is required"),
  phone: z.string().regex(/^01[0125][0-9]{8}$/, "Invalid Egyptian phone"),
  details: z.string().min(5, "Full address details required"),
});

type ChangePasswordForm = z.infer<typeof changePasswordSchema>;
type AddressForm = z.infer<typeof addressSchema>;

export default function ProfilePage() {
  const [isChangingPass, setIsChangingPass] = useState(false);
  const [isAddingAddr, setIsAddingAddr] = useState(false);
  const queryClient = useQueryClient();

  const { data: addressesRes, isLoading: addrLoading } = useQuery({
    queryKey: ["addresses"],
    queryFn: authService.getAddresses,
  });

  const passForm = useForm<ChangePasswordForm>({
    resolver: zodResolver(changePasswordSchema),
  });

  const addrForm = useForm<AddressForm>({
    resolver: zodResolver(addressSchema),
  });

  const onChangePassword = async (data: ChangePasswordForm) => {
    setIsChangingPass(true);
    try {
      const res = await authService.changePassword(data);
      if (res.token) {
        setCookie("userToken", res.token, { maxAge: 60 * 60 * 24 * 7 });
      }
      toast.success("Password changed successfully!");
      passForm.reset();
    } catch (error: unknown) {
      toast.error(
        error instanceof Error ? error.message : "Failed to change password",
      );
    } finally {
      setIsChangingPass(false);
    }
  };

  const onAddAddress = async (data: AddressForm) => {
    setIsAddingAddr(true);
    try {
      await authService.addAddress(data);
      queryClient.invalidateQueries({ queryKey: ["addresses"] });
      toast.success("Address saved!");
      addrForm.reset();
    } catch (error: unknown) {
      toast.error(
        error instanceof Error ? error.message : "Failed to save address",
      );
    } finally {
      setIsAddingAddr(false);
    }
  };

  const handleDeleteAddress = async (id: string) => {
    try {
      await authService.deleteAddress(id);
      queryClient.invalidateQueries({ queryKey: ["addresses"] });
      toast.success("Address deleted");
    } catch {
      toast.error("Failed to delete address");
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <div className="flex items-center gap-3">
        <UserCheck className="w-7 h-7 text-green-600" />
        <h1 className="text-2xl font-bold text-gray-900">Account Settings</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Change Password Section */}
        <form
          onSubmit={passForm.handleSubmit(onChangePassword)}
          className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4 h-fit"
        >
          <div className="flex items-center gap-2 text-lg font-bold text-gray-900 border-b border-gray-100 pb-3">
            <KeyRound className="w-5 h-5 text-green-600" />
            <h2>Change Password</h2>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Current Password
            </label>
            <input
              type="password"
              {...passForm.register("currentPassword")}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            />
            {passForm.formState.errors.currentPassword && (
              <p className="text-xs text-red-500 mt-1">
                {passForm.formState.errors.currentPassword.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              New Password
            </label>
            <input
              type="password"
              {...passForm.register("password")}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            />
            {passForm.formState.errors.password && (
              <p className="text-xs text-red-500 mt-1">
                {passForm.formState.errors.password.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirm New Password
            </label>
            <input
              type="password"
              {...passForm.register("rePassword")}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            />
            {passForm.formState.errors.rePassword && (
              <p className="text-xs text-red-500 mt-1">
                {passForm.formState.errors.rePassword.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isChangingPass}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 rounded-xl transition flex items-center justify-center cursor-pointer disabled:opacity-50"
          >
            {isChangingPass ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              "Update Password"
            )}
          </button>
        </form>

        {/* Saved Addresses Section */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-5">
          <div className="flex items-center gap-2 text-lg font-bold text-gray-900 border-b border-gray-100 pb-3">
            <MapPin className="w-5 h-5 text-green-600" />
            <h2>Saved Addresses</h2>
          </div>

          <form
            onSubmit={addrForm.handleSubmit(onAddAddress)}
            className="space-y-3"
          >
            <div className="grid grid-cols-2 gap-3">
              <input
                {...addrForm.register("name")}
                placeholder="Label (Home / Work)"
                className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
              />
              <input
                {...addrForm.register("city")}
                placeholder="City"
                className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
              />
            </div>
            <input
              {...addrForm.register("phone")}
              placeholder="Phone (010...)"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            />
            <input
              {...addrForm.register("details")}
              placeholder="Street, Building, Apartment..."
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            />
            <button
              type="submit"
              disabled={isAddingAddr}
              className="w-full bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium py-2 rounded-lg flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{isAddingAddr ? "Saving..." : "Add Address"}</span>
            </button>
          </form>

          {/* Existing Addresses List */}
          <div className="space-y-2.5 pt-2">
            {addrLoading ? (
              <Loader2 className="w-5 h-5 animate-spin text-green-600 mx-auto" />
            ) : addressesRes?.data && addressesRes.data.length > 0 ? (
              addressesRes.data.map((addr) => (
                <div
                  key={addr._id}
                  className="flex items-start justify-between p-3 rounded-xl bg-gray-50 border border-gray-100"
                >
                  <div>
                    <span className="text-xs font-bold bg-green-100 text-green-800 px-2 py-0.5 rounded">
                      {addr.name}
                    </span>
                    <p className="text-sm font-medium text-gray-800 mt-1">
                      {addr.city} — {addr.details}
                    </p>
                    <p className="text-xs text-gray-500">{addr.phone}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteAddress(addr._id)}
                    className="p-1.5 text-gray-400 hover:text-red-500 transition cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            ) : (
              <p className="text-xs text-gray-500 text-center py-4">
                No saved addresses yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
