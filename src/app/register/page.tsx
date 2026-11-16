
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";

export default function RegisterPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const isKhmer = language === "km";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            (isKhmer ? "ការចុះឈ្មោះបរាជ័យ" : "Registration failed")
        );
      }

      setSuccess(
        isKhmer
          ? "បង្កើតគណនីបានជោគជ័យ! កំពុងបញ្ជូនទៅកាន់ទំព័រចូល..."
          : "Account created successfully! Redirecting to login..."
      );

      setTimeout(() => {
        router.push("/login");
      }, 1500);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : isKhmer
            ? "មានបញ្ហាមួយបានកើតឡើង"
            : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />

      <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4 py-10 sm:px-6 sm:py-14">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <h1 className="text-xl font-black text-slate-950 sm:text-2xl">
            {isKhmer ? "បង្កើតគណនីរបស់អ្នក" : "Create your account"}
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            {isKhmer
              ? "ចូលរួមជាមួយ Cambodia University Review និងចែករំលែកបទពិសោធន៍របស់អ្នកអំពីសាកលវិទ្យាល័យ។"
              : "Join Cambodia University Review and share your university experience."}
          </p>

          <form onSubmit={handleRegister} className="mt-7 space-y-4">
            <label className="block text-sm font-semibold text-slate-800">
              {isKhmer ? "ឈ្មោះពេញ" : "Full name"}
              <input
                type="text"
                placeholder={isKhmer ? "ឈ្មោះរបស់អ្នក" : "Your name"}
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={50}
                required
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </label>

            <label className="block text-sm font-semibold text-slate-800">
              {isKhmer ? "អ៊ីមែល" : "Email"}
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </label>

            <label className="block text-sm font-semibold text-slate-800">
              {isKhmer ? "ពាក្យសម្ងាត់" : "Password"}
              <input
                type="password"
                placeholder={
                  isKhmer ? "យ៉ាងតិច ៨ តួអក្សរ" : "At least 8 characters"
                }
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
                maxLength={72}
                required
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </label>

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 p-3 text-sm text-red-600"
              >
                {error}
              </p>
            )}

            {success && (
              <p
                role="status"
                className="rounded-xl bg-green-50 p-3 text-sm text-green-700"
              >
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-blue-950 py-3 font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? isKhmer
                  ? "កំពុងបង្កើតគណនី..."
                  : "Creating account..."
                : isKhmer
                  ? "បង្កើតគណនី"
                  : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            {isKhmer ? "មានគណនីរួចហើយមែនទេ?" : "Already registered?"}{" "}
            <Link
              href="/login"
              className="font-semibold text-blue-700 hover:underline"
            >
              {isKhmer ? "ចូលគណនី" : "Sign in"}
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}
