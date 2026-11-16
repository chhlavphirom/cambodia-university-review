
"use client";

import Link from "next/link";
import type { University } from "@/types/university";
import { useLanguage } from "@/context/LanguageContext";
import ReviewSection from "@/components/ReviewSection";
import UniversityLogo from "@/components/UniversityLogo";
import UniversityRatingSummary from "@/components/UniversityRatingSummary";

export default function UniversityDetailsContent({
  university,
}: {
  university: University;
}) {
  const { language } = useLanguage();
  const isKhmer = language === "km";

  const labels = {
    back: isKhmer ? "← ត្រឡប់ទៅសាកលវិទ្យាល័យ" : "← Back to universities",
    public: isKhmer ? "ស្ថាប័នរដ្ឋ" : "Public institution",
    private: isKhmer ? "ស្ថាប័នឯកជន" : "Private institution",
    profile: isKhmer ? "ប្រវត្តិរូបសាកលវិទ្យាល័យ" : "University profile",
    about: isKhmer ? "អំពីសាកលវិទ្យាល័យនេះ" : "About this university",
    tuition: isKhmer ? "ថ្លៃសិក្សា" : "Tuition Fees",
    majors: isKhmer ? "ជំនាញសិក្សា" : "Available Majors",
    admission: isKhmer ? "លក្ខខណ្ឌចូលរៀន" : "Admission Requirements",
    contact: isKhmer ? "ព័ត៌មានទំនាក់ទំនង" : "Contact Information",
    email: isKhmer ? "អ៊ីមែល" : "Email",
    phone: isKhmer ? "ទូរស័ព្ទ" : "Phone",
    information: isKhmer ? "ព័ត៌មានសាកលវិទ្យាល័យ" : "University information",
    abbreviation: isKhmer ? "អក្សរកាត់" : "Abbreviation",
    location: isKhmer ? "ទីតាំង" : "Location",
    foundingYear: isKhmer ? "ឆ្នាំបង្កើត" : "Founding year",
    type: isKhmer ? "ប្រភេទស្ថាប័ន" : "Institution type",
    website: isKhmer ? "គេហទំព័រផ្លូវការ" : "Official website",
    visitWebsite: isKhmer ? "ចូលទៅកាន់គេហទំព័រ →" : "Visit website →",
    explore: isKhmer
      ? "ស្វែងរកសាកលវិទ្យាល័យផ្សេងទៀត →"
      : "Explore other universities →",
    unavailable: isKhmer ? "មិនមានព័ត៌មានទេ" : "Not available",
    notVerified: isKhmer
      ? "មិនទាន់ផ្ទៀងផ្ទាត់ទេ។ សូមទាក់ទងសាកលវិទ្យាល័យ។"
      : "Not verified. Please contact the university.",
    country: isKhmer ? "កម្ពុជា" : "Cambodia",
  };

  return (
    <>
      <section className="bg-linear-to-br from-blue-950 to-indigo-900 px-4 py-10 text-white sm:px-6 sm:py-16">
        <div className="mx-auto w-full max-w-6xl">
          <Link
            href="/universities"
            className="text-sm font-semibold text-blue-200 hover:text-white"
          >
            {labels.back}
          </Link>

          <div className="mt-8 flex min-w-0 flex-col items-start gap-4 sm:mt-10 sm:flex-row sm:items-center sm:gap-6">
            <div className="rounded-3xl bg-white shadow-lg">
              <UniversityLogo
                name={university.name}
                shortName={university.shortName}
                logo={university.logo}
              />
            </div>

            <div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-blue-200">
                {university.type === "Public"
                  ? labels.public
                  : labels.private}
              </span>

              <h1 className="mt-4 wrap-break-word text-2xl font-black sm:text-3xl md:text-4xl">
                {university.name}
              </h1>

              <p className="mt-3 text-blue-100">
                📍 {university.location}, {labels.country}
              </p>

              <UniversityRatingSummary universityId={university.id} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-5 px-4 py-8 sm:gap-4 sm:p-7 sm:px-6 sm:py-12 lg:grid-cols-[1.5fr_0.8fr]">
        <div>
          <article className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-7 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
              {labels.profile}
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-950">
              {labels.about}
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              {university.description}
            </p>
          </article>

          <article className="mt-7 rounded-2xl border border-slate-200 bg-white p-4 sm:p-7 shadow-sm">
            <h2 className="text-xl font-bold text-slate-950">
              {labels.tuition}
            </h2>
            <p className="mt-3 text-slate-600">
              {university.tuitionFee || labels.notVerified}
            </p>
          </article>

          <article className="mt-7 rounded-2xl border border-slate-200 bg-white p-4 sm:p-7 shadow-sm">
            <h2 className="text-xl font-bold text-slate-950">
              {labels.majors}
            </h2>

            {university.majors?.length ? (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
                {university.majors.map((major) => (
                  <li key={major}>{major}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-slate-600">{labels.notVerified}</p>
            )}
          </article>

          <article className="mt-7 rounded-2xl border border-slate-200 bg-white p-4 sm:p-7 shadow-sm">
            <h2 className="text-xl font-bold text-slate-950">
              {labels.admission}
            </h2>

            {university.admissionRequirements?.length ? (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
                {university.admissionRequirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-slate-600">{labels.notVerified}</p>
            )}
          </article>

          <article className="mt-7 rounded-2xl border border-slate-200 bg-white p-4 sm:p-7 shadow-sm">
            <h2 className="text-xl font-bold text-slate-950">
              {labels.contact}
            </h2>

            <p className="mt-3 text-slate-600">
              {labels.email}: {university.contactEmail || labels.unavailable}
            </p>

            <p className="mt-2 text-slate-600">
              {labels.phone}: {university.contactPhone || labels.unavailable}
            </p>
          </article>

          <ReviewSection universityId={university.id} />
        </div>

        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-7">
          <h2 className="text-lg font-bold text-slate-950">
            {labels.information}
          </h2>

          <dl className="mt-6 space-y-5 text-sm">
            <div>
              <dt className="text-slate-500">{labels.abbreviation}</dt>
              <dd className="mt-1 font-semibold text-slate-900">
                {university.shortName}
              </dd>
            </div>

            <div>
              <dt className="text-slate-500">{labels.location}</dt>
              <dd className="mt-1 font-semibold text-slate-900">
                {university.location}, {labels.country}
              </dd>
            </div>

            <div>
              <dt className="text-slate-500">{labels.foundingYear}</dt>
              <dd className="mt-1 font-semibold text-slate-900">
                {university.foundingYear ?? labels.notVerified}
              </dd>
            </div>

            <div>
              <dt className="text-slate-500">{labels.type}</dt>
              <dd className="mt-1 font-semibold text-slate-900">
                {university.type === "Public"
                  ? labels.public
                  : labels.private}
              </dd>
            </div>

            <div>
              <dt className="text-slate-500">{labels.website}</dt>
              <dd className="mt-1 font-semibold text-blue-600">
                {university.website ? (
                  <a
                    href={university.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {labels.visitWebsite}
                  </a>
                ) : (
                  labels.unavailable
                )}
              </dd>
            </div>
          </dl>

          <Link
            href="/universities"
            className="mt-7 block rounded-xl border border-blue-200 py-3 text-center text-sm font-bold text-blue-900 transition hover:bg-blue-950 hover:text-white"
          >
            {labels.explore}
          </Link>
        </aside>
      </section>
    </>
  );
}
