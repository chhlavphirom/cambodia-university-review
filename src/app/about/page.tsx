
"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
  const { language } = useLanguage();
  const isKhmer = language === "km";

  return (
    <>
      <Navbar />

      <main className="min-h-[70vh]">
        <section className="bg-linear-to-br from-blue-950 to-indigo-900 px-4 py-12 text-white sm:px-6 sm:py-20">
          <div className="mx-auto w-full max-w-4xl">
            <p className="text-xs font-bold tracking-[0.2em] text-blue-300">
              {isKhmer ? "អំពីយើង" : "ABOUT US"}
            </p>

            <h1 className="mt-4 text-3xl font-black sm:text-4xl md:text-5xl">
              {isKhmer
                ? "ជួយនិស្សិតស្វែងយល់ពីជម្រើសរបស់ពួកគេ។"
                : "Helping students explore their options."}
            </h1>

            <p className="mt-6 max-w-2xl leading-8 text-blue-100">
              {isKhmer
                ? "Cambodia University Review (CUR) គឺជាគម្រោងវេទិកាមួយដែលបង្កើតឡើងដើម្បីធ្វើឱ្យការស្វែងរក និងប្រៀបធៀបព័ត៌មានអំពីសាកលវិទ្យាល័យកាន់តែងាយស្រួល។"
                : "Cambodia University Review (CUR) is a platform concept built to make university information easier to discover and compare."}
            </p>
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-4 px-4 py-10 sm:gap-6 sm:px-6 sm:py-16 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-7">
            <h2 className="text-xl font-bold">
              {isKhmer ? "គោលបំណងរបស់យើង" : "Our purpose"}
            </h2>

            <p className="mt-3 leading-7 text-slate-600">
              {isKhmer
                ? "យើងមានគោលបំណងប្រមូលផ្តុំព័ត៌មានមានប្រយោជន៍អំពីគ្រឹះស្ថានឧត្តមសិក្សានៅកម្ពុជាទៅក្នុងបញ្ជីតែមួយដែលងាយស្រួលប្រើប្រាស់។"
                : "We aim to bring useful information about higher education institutions in Cambodia into one accessible directory."}
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-7">
            <h2 className="text-xl font-bold">
              {isKhmer ? "របៀបអនុវត្តរបស់យើង" : "Our approach"}
            </h2>

            <p className="mt-3 leading-7 text-slate-600">
              {isKhmer
                ? "យើងចង់បង្ហាញព័ត៌មានអំពីគ្រឹះស្ថានសិក្សាឱ្យបានច្បាស់លាស់ ហើយនៅពេលអនាគត គាំទ្រមតិយោបល់ប្រកបដោយការគិតពិចារណាពីនិស្សិត តាមរយៈការត្រួតពិនិត្យដោយយុត្តិធម៌ និងគោលការណ៍វាយតម្លៃប្រកបដោយតម្លាភាព។"
                : "We want to make institution details clear and, in future, support thoughtful student feedback through fair moderation and transparent review guidelines."}
            </p>
          </article>
        </section>
      </main>

      <Footer />
    </>
  );
}
