



"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";

export default function LoginPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const isKhmer = language === "km";

  const t = {
    title: isKhmer ? "សូមស្វាគមន៍មកវិញ" : "Welcome back",
    description: isKhmer
      ? "ចូលគណនី Cambodia University Review របស់អ្នក។"
      : "Sign in to your Cambodia University Review account.",
    email: isKhmer ? "អ៊ីមែល" : "Email",
    password: isKhmer ? "ពាក្យសម្ងាត់" : "Password",
    emailPlaceholder: isKhmer ? "បញ្ចូលអ៊ីមែលរបស់អ្នក" : "you@example.com",
    passwordPlaceholder: isKhmer
      ? "បញ្ចូលពាក្យសម្ងាត់របស់អ្នក"
      : "Enter your password",
    signingIn: isKhmer ? "កំពុងចូលគណនី..." : "Signing in...",
    signIn: isKhmer ? "ចូលគណនី" : "Sign in",
    newUser: isKhmer ? "ថ្មីចំពោះ CUR មែនទេ?" : "New to CUR?",
    createAccount: isKhmer ? "បង្កើតគណនី" : "Create an account",
    loginFailed: isKhmer ? "ការចូលគណនីបរាជ័យ" : "Login failed",
    connectionError: isKhmer
      ? "មិនអាចភ្ជាប់ទៅម៉ាស៊ីនមេបានទេ។ សូមព្យាយាមម្ដងទៀត។"
      : "Cannot connect to the server. Please try again.",
  };

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || t.loginFailed);
        return;
      }

      router.push("/");
      router.refresh();
    } catch {
      setError(t.connectionError);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />

      <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4 py-10 sm:px-6 sm:py-14">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <h1 className="text-xl font-black sm:text-2xl">{t.title}</h1>

          <p className="mt-2 text-sm text-slate-500">
            {t.description}
          </p>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <label className="block text-sm font-semibold">
              {t.email}
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.emailPlaceholder}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-blue-500"
              />
            </label>

            <label className="block text-sm font-semibold">
              {t.password}
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t.passwordPlaceholder}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-blue-500"
              />
            </label>

            {error && (
              <p className="text-sm text-red-600">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-blue-950 py-3 font-semibold text-white disabled:opacity-60"
            >
              {loading ? t.signingIn : t.signIn}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            {t.newUser}{" "}
            <Link href="/register" className="font-semibold text-blue-700">
              {t.createAccount}
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}



