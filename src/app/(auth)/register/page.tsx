"use client"

import { registerSchema } from "@/lib/validations/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";


type RegisterFormData = z.infer<typeof registerSchema>

export default function RegisterPage() {

  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const {register, handleSubmit, formState: {errors},} = useForm<RegisterFormData>({
    resolver : zodResolver(registerSchema)
  })

  const onSubmit = async(data: RegisterFormData)  => {
    try{
      setLoading(true);
      setMessage("");

      const response = await fetch('/api/auth/register', {
        method: "POST",
        headers : {"Content-Type": "application/json"},
        body: JSON.stringify(data)
      })

      const result = await response.json();

      if(!response.ok){
        setMessage(result.message || "Register failed!");
        return;
      }

      router.push("/home")
      router.refresh()

    } catch(error){
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="mb-6 text-center text-3xl font-bold text-slate-900">
          Create Account
        </h1>

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Full Name</label>
            <input
            {...register("name")}
              type="text"
              placeholder="Enter your name"
              className="w-full rounded-md border border-slate-300 px-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-100"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Email Address</label>
            <input
            {...register("email")}
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-md border border-slate-300 px-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-100"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Password</label>
            <input
            {...register("password")}
              type="password"
              placeholder="Create a password"
              className="w-full rounded-md border border-slate-300 px-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-100"
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>

          {message && (
            <p className="text-center text-sm text-red-500">
              {message}
            </p>
          )}

          <button

            type="submit"
            className="w-full rounded-md bg-emerald-700 px-4 py-3 font-medium text-white transition hover:bg-emerald-800"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <a href="/login" className="font-semibold text-emerald-700 hover:underline">
            Login
          </a>
        </p>
      </div>
    </main>
  );
}
