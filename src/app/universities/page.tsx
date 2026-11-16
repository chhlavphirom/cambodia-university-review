
"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UniversityDirectory from "@/components/UniversityDirectory";
import { useLanguage } from "@/context/LanguageContext";

export default function UniversitiesPage() {
  const { language } = useLanguage();
  const isKhmer = language === "km";

  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        <section className="bg-linear-to-r from-blue-950 to-indigo-900 px-6 py-16 text-white">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-bold tracking-[0.2em] text-blue-300">
              {isKhmer
                ? "ស្វែងយល់អំពីការអប់រំឧត្តមសិក្សា"
                : "EXPLORE HIGHER EDUCATION"}
            </p>

            <h1 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">
              {isKhmer
                ? "សាកលវិទ្យាល័យនៅកម្ពុជា"
                : "Universities in Cambodia"}
            </h1>

            <p className="mt-4 max-w-2xl leading-7 text-blue-100">
              {isKhmer
                ? "ស្វែងរក និងត្រងសាកលវិទ្យាល័យតាមឈ្មោះ ទីតាំង និងប្រភេទគ្រឹះស្ថាន។"
                : "Search and filter the starter directory by institution name, location, and type."}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-10">
          <UniversityDirectory />

          <p className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
            {isKhmer
              ? "ចំណាំ៖ ព័ត៌មាននេះជាទិន្នន័យដំបូងសម្រាប់គម្រោងអភិវឌ្ឍន៍គេហទំព័រ មិនមែនជាបញ្ជីផ្លូវការឬពេញលេញទេ។ សូមផ្ទៀងផ្ទាត់ស្ថានភាពគ្រឹះស្ថាន ទីតាំង ឆ្នាំបង្កើត និងរូបសញ្ញាផ្លូវការ មុនពេលយកទៅប្រើប្រាស់ ឬផ្សព្វផ្សាយ។"
              : "Data note: This is starter content for a development project, not an official or complete registry. Please verify institution status, location, founding year, and official logos before relying on or publishing the information."}
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}

