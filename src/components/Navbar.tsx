

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
};

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, setLanguage } = useLanguage();

  const isKhmer = language === "km";

  const links = [
    { href: "/", label: isKhmer ? "ទំព័រដើម" : "Home" },
    { href: "/universities", label: isKhmer ? "សាកលវិទ្យាល័យ" : "Universities" },
    { href: "/about", label: isKhmer ? "អំពីយើង" : "About" },
  ];

  useEffect(() => {
    fetch("/api/me")
      .then((response) => response.json())
      .then((data) => setUser(data.user ?? null))
      .catch(() => setUser(null));
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  async function handleLogout() {
    try {
      const response = await fetch("/api/logout", {
        method: "POST",
      });

      if (response.ok) {
        setUser(null);
        setMenuOpen(false);
        router.push("/");
        router.refresh();
      }
    } catch (error) {
      console.error("Logout error:", error);
    }
  }

  function LanguageButtons() {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-slate-200 p-1">
        <button
          type="button"
          onClick={() => setLanguage("km")}
          aria-label="Switch to Khmer"
          title="ភាសាខ្មែរ"
          className={`rounded-md px-2 py-1 transition ${
            isKhmer ? "bg-blue-100 ring-2 ring-blue-700" : "hover:bg-slate-100"
          }`}
        >
          <Image
            src="https://flagcdn.com/w40/kh.png"
            alt="Cambodia"
            width={26}
            height={18}
            unoptimized
          />
        </button>

        <button
          type="button"
          onClick={() => setLanguage("en")}
          aria-label="Switch to English"
          title="English"
          className={`rounded-md px-2 py-1 transition ${
            !isKhmer ? "bg-blue-100 ring-2 ring-blue-700" : "hover:bg-slate-100"
          }`}
        >
          <Image
            src="https://flagcdn.com/w40/us.png"
            alt="United States"
            width={26}
            height={18}
            unoptimized
          />
        </button>
      </div>
    );
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/cur-logo.png"
            alt="Cambodia University Review"
            width={180}
            height={60}
            priority
            className="h-10 w-auto object-contain sm:h-12"
          />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 text-sm font-semibold md:flex lg:gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                pathname === link.href
                  ? "text-blue-700"
                  : "text-slate-600 transition hover:text-blue-700"
              }
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop account controls */}
        <div className="hidden items-center gap-3 md:flex">
          <LanguageButtons />

          {user ? (
            <>
              <Link
                href="/profile"
                className="text-sm font-semibold text-blue-950 hover:text-blue-700"
              >
                {isKhmer ? "គណនីរបស់ខ្ញុំ" : "My Profile"}
              </Link>

              <span className="hidden text-sm font-semibold text-blue-950 xl:inline">
                {isKhmer ? "សូមស្វាគមន៍" : "Welcome"}, {user.name}
              </span>

              <button
                onClick={handleLogout}
                className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                {isKhmer ? "ចាកចេញ" : "Log out"}
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-semibold text-blue-950 hover:text-blue-700"
              >
                {isKhmer ? "ចូលគណនី" : "Sign in"}
              </Link>

              <Link
                href="/register"
                className="rounded-xl bg-blue-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                {isKhmer ? "បង្កើតគណនី" : "Create account"}
              </Link>
            </>
          )}
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguageButtons />

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-2xl text-blue-950 hover:bg-slate-100"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 shadow-lg md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold ${
                  pathname === link.href ? "text-blue-700" : "text-slate-700"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="border-t border-slate-200 pt-4">
              {user ? (
                <div className="flex flex-col gap-4">
                  <Link href="/profile" className="text-sm font-semibold text-blue-950">
                    {isKhmer ? "គណនីរបស់ខ្ញុំ" : "My Profile"}
                  </Link>

                  <p className="text-sm text-slate-500">
                    {isKhmer ? "សូមស្វាគមន៍" : "Welcome"}, {user.name}
                  </p>

                  <button
                    onClick={handleLogout}
                    className="w-full rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white"
                  >
                    {isKhmer ? "ចាកចេញ" : "Log out"}
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <Link
                    href="/login"
                    className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-blue-950"
                  >
                    {isKhmer ? "ចូលគណនី" : "Sign in"}
                  </Link>

                  <Link
                    href="/register"
                    className="rounded-xl bg-blue-950 px-4 py-3 text-center text-sm font-semibold text-white"
                  >
                    {isKhmer ? "បង្កើតគណនី" : "Create account"}
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

