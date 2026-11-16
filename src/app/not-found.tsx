
"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function NotFound() {
  const { language } = useLanguage();
  const isKhmer = language === "km";

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-bold tracking-widest text-blue-700">
        404
      </p>

      <h1 className="mt-3 text-3xl font-black">
        {isKhmer ? "រកមិនឃើញទំព័រ" : "Page not found"}
      </h1>

      <p className="mt-3 text-slate-500">
        {isKhmer
          ? "ទំព័រដែលអ្នកកំពុងស្វែងរកមិនមានទេ។"
          : "The page you are looking for does not exist."}
      </p>

      <Link
        href="/universities"
        className="mt-7 rounded-xl bg-blue-950 px-6 py-3 font-semibold text-white"
      >
        {isKhmer ? "មើលសាកលវិទ្យាល័យ" : "Browse universities"}
      </Link>
    </main>
  );
}
