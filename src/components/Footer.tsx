
"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { language } = useLanguage();
  const isKhmer = language === "km";

  return (
    <footer className="bg-slate-950 px-6 py-10 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <Link href="/" className="inline-flex items-center">
            <Image
              src="/cur-logo.png"
              alt="Cambodia University Review"
              width={180}
              height={60}
              className="h-12 w-auto object-contain brightness-0 invert"            />
          </Link>

          <p className="mt-2 text-sm">
            {isKhmer
              ? "ជួយនិស្សិតស្វែងយល់អំពីការអប់រំថ្នាក់ឧត្តមសិក្សានៅកម្ពុជា។"
              : "Helping students explore higher education in Cambodia."}
          </p>
        </div>

        <div className="flex gap-5 text-sm">
          <Link href="/universities" className="hover:text-white">
            {isKhmer ? "សាកលវិទ្យាល័យ" : "Universities"}
          </Link>

          <Link href="/about" className="hover:text-white">
            {isKhmer ? "អំពីយើង" : "About"}
          </Link>
        </div>
      </div>

      <p className="mx-auto mt-8 max-w-7xl border-t border-slate-800 pt-5 text-xs">
        © 2026 Cambodia University Review.{" "}
        {isKhmer
          ? "វេទិកាព័ត៌មានឯករាជ្យសម្រាប់និស្សិត។"
          : "Independent student information platform."}
      </p>
    </footer>
  );
}

