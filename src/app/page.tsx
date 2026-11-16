
"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UniversityCard from "@/components/UniversityCard";
import { universities } from "@/data/universities";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

type RatingSummary = {
  universityId: number;
  averageRating: number;
  reviewCount: number;
};

export default function Home() {
  const featured = universities.slice(0, 3);
  const [ratingSummaries, setRatingSummaries] = useState<RatingSummary[]>([]);
  const { language } = useLanguage();
  const isKhmer = language === "km";

  useEffect(() => {
    async function loadRatings() {
      try {
        const response = await fetch("/api/reviews/summary");

        if (!response.ok) {
          throw new Error("Could not load ratings");
        }

        const data = await response.json();
        setRatingSummaries(data);
      } catch (error) {
        console.error("Failed to load ratings:", error);
      }
    }

    loadRatings();
  }, []);

  return (
    <>
      <Navbar />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-linear-to-br from-blue-950 via-blue-900 to-indigo-900">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-24 md:py-32">
            <span className="inline-flex max-w-full rounded-full border border-blue-300/30 bg-white/10 px-3 py-2 text-[10px] font-semibold tracking-wide text-blue-100 sm:px-4 sm:text-xs">
              CAMBODIA UNIVERSITY REVIEW
            </span>

            <h1 className="mx-auto mt-6 max-w-4xl text-3xl font-black leading-snug tracking-tight text-white sm:mt-8 sm:text-4xl sm:leading-tight md:text-6xl">
              {isKhmer ? (
                <>
                  ស្វែងរកសាកលវិទ្យាល័យដែលត្រឹមត្រូវ{" "}
                  <span className="text-blue-300">សម្រាប់អនាគតរបស់អ្នក។</span>
                </>
              ) : (
                <>
                  Find the right university{" "}
                  <span className="text-blue-300">for your future.</span>
                </>
              )}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-blue-100 sm:mt-6 sm:text-base sm:leading-8 md:text-lg">
              {isKhmer
                ? "ស្វែងយល់អំពីគ្រឹះស្ថានឧត្តមសិក្សានានានៅទូទាំងប្រទេសកម្ពុជា ស្វែងរកព័ត៌មាន និងធ្វើការសម្រេចចិត្តបានកាន់តែច្បាស់លាស់អំពីអនាគតសិក្សារបស់អ្នក។"
                : "Explore higher education institutions across Cambodia, compare information, and make a more informed choice about your next step."}
            </p>

            <div className="mx-auto mt-7 flex max-w-md flex-col justify-center gap-3 sm:mt-9 sm:max-w-none sm:flex-row">
              <Link
                href="/universities"
                className="w-full rounded-xl bg-white px-6 py-3.5 text-center text-sm font-bold text-blue-950 transition hover:bg-blue-50 sm:w-auto sm:px-7 sm:text-base"
              >
                {isKhmer ? "ស្វែងរកសាកលវិទ្យាល័យ →" : "Explore universities →"}
              </Link>

              <Link
                href="/about"
                className="w-full rounded-xl border border-white/30 px-6 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto sm:px-7 sm:text-base"
              >
                {isKhmer ? "អំពីគេហទំព័រ" : "About the platform"}
              </Link>
            </div>

            <div className="mx-auto mt-10 grid max-w-xl grid-cols-2 gap-3 text-left sm:mt-14 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-3 sm:p-4">
                <p className="text-2xl font-black text-white">
                  {universities.length}
                </p>
                <p className="mt-1 text-xs text-blue-100">
                  {isKhmer ? "សាកលវិទ្យាល័យក្នុងបញ្ជី" : "Starter listings"}
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-3 sm:p-4">
                <p className="text-2xl font-black text-white">2</p>
                <p className="mt-1 text-xs text-blue-100">
                  {isKhmer ? "ប្រភេទគ្រឹះស្ថាន" : "Institution types"}
                </p>
              </div>

              <div className="col-span-2 rounded-2xl border border-white/15 bg-white/10 p-3 sm:col-span-1 sm:p-4">
                <p className="text-2xl font-black text-white">1</p>
                <p className="mt-1 text-xs text-blue-100">
                  {isKhmer ? "ប្រទេស៖ កម្ពុជា" : "Country: Cambodia"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured universities */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-blue-700">
                {isKhmer ? "ចាប់ផ្តើមស្វែងយល់" : "START EXPLORING"}
              </p>

              <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                {isKhmer ? "សាកលវិទ្យាល័យពិសេស" : "Featured universities"}
              </h2>

              <p className="mt-3 text-sm text-slate-500 sm:text-base">
                {isKhmer
                  ? "សាកលវិទ្យាល័យមួយចំនួនដើម្បីជួយអ្នកចាប់ផ្តើមស្វែងយល់។"
                  : "A few institutions to help you get started."}
              </p>
            </div>

            <Link
              href="/universities"
              className="text-sm font-bold text-blue-700 hover:underline"
            >
              {isKhmer ? "មើលសាកលវិទ្យាល័យទាំងអស់ →" : "View all universities →"}
            </Link>
          </div>

          <div className="mt-7 grid gap-4 sm:mt-9 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((u) => {
              const summary = ratingSummaries.find(
                (item) => item.universityId === Number(u.id)
              );

              return (
                <UniversityCard
                  key={u.id}
                  university={u}
                  averageRating={summary?.averageRating ?? 0}
                  reviewCount={summary?.reviewCount ?? 0}
                />
              );
            })}
          </div>
        </section>

        {/* Purpose */}
        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="text-xs font-bold tracking-[0.2em] text-blue-700">
              {isKhmer ? "គោលបំណងរបស់យើង" : "OUR PURPOSE"}
            </p>

            <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
              {isKhmer
                ? "ធ្វើឱ្យការស្វែងរកសាកលវិទ្យាល័យកាន់តែងាយស្រួល"
                : "Make university research easier"}
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              {isKhmer
                ? "Cambodia University Review គឺជាគេហទំព័រដែលផ្តោតលើនិស្សិត ដើម្បីជួយឱ្យការស្វែងរកគ្រឹះស្ថានឧត្តមសិក្សា និងការទទួលបានព័ត៌មានមានប្រយោជន៍កាន់តែងាយស្រួលនៅកន្លែងតែមួយ។ និស្សិតអាចចែករំលែកមតិយោបល់ និងការវាយតម្លៃរបស់ពួកគេ។"
                : "Cambodia University Review is a student-focused directory concept designed to make it easier to discover higher education institutions and access useful information in one place. Reviews and ratings can be added as the platform develops."}
            </p>

            <Link
              href="/about"
              className="mt-7 inline-flex rounded-xl bg-blue-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 sm:mt-8 sm:text-base"
            >
              {isKhmer ? "ស្វែងយល់អំពី CUR" : "Learn about CUR"}
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

