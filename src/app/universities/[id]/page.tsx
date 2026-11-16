
import Link from "next/link";
import { notFound } from "next/navigation";
import { PrismaClient } from "@prisma/client";
import type { University } from "@/types/university";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReviewSection from "@/components/ReviewSection";
import UniversityLogo from "@/components/UniversityLogo";
import UniversityRatingSummary from "@/components/UniversityRatingSummary";

const prisma = new PrismaClient();

export default async function UniversityDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const universityId = Number(id);

  if (!Number.isInteger(universityId) || universityId <= 0) {
    notFound();
  }

  const record = await prisma.university.findUnique({
    where: { id: universityId },
    select: {
      id: true,
      name: true,
      shortName: true,
      location: true,
      foundingYear: true,
      type: true,
      logo: true,
      description: true,
      website: true,
      tuitionFee: true,
      majors: true,
      admissionRequirements: true,
      contactEmail: true,
      contactPhone: true,
      },
  });

  if (!record) notFound();

  const university: University = {
    ...record,
    type: record.type === "PUBLIC" ? "Public" : "Private",
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50">
        <section className="bg-linear-to-br from-blue-950 to-indigo-900 px-6 py-16 text-white">
          <div className="mx-auto max-w-6xl">
            <Link
              href="/universities"
              className="text-sm font-semibold text-blue-200 hover:text-white"
            >
              ← Back to universities
            </Link>

            <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <div className="rounded-3xl bg-white shadow-lg">
                <UniversityLogo
                  name={university.name}
                  shortName={university.shortName}
                  logo={university.logo}
                />
              </div>

              <div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-blue-200">
                  {university.type} institution
                </span>

                <h1 className="mt-4 text-3xl font-black md:text-4xl">
                  {university.name}
                </h1>

                <p className="mt-3 text-blue-100">
                  📍 {university.location}, Cambodia
                </p>

                <UniversityRatingSummary universityId={university.id} />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-7 px-6 py-12 lg:grid-cols-[1.5fr_0.8fr]">
          <div>
            <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                University profile
              </p>

              <h2 className="mt-2 text-2xl font-bold text-slate-950">
                About this university
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                {university.description}
              </p>
            </article>

            <article className="mt-7 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <h2 className="text-xl font-bold text-slate-950">
                Tuition Fees
              </h2>
              <p className="mt-3 text-slate-600">
                {university.tuitionFee || "Not verified. Please contact the university."}
              </p>
            </article>

            <article className="mt-7 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <h2 className="text-xl font-bold text-slate-950">
                Available Majors
              </h2>
              {university.majors?.length ? (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
                  {university.majors.map((major) => (
                    <li key={major}>{major}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-slate-600">
                  Not verified. Please contact the university.
                </p>
              )}
            </article>

            <article className="mt-7 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <h2 className="text-xl font-bold text-slate-950">
                Admission Requirements
              </h2>
              {university.admissionRequirements?.length ? (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
                  {university.admissionRequirements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-slate-600">
                  Not verified. Please contact the university.
                </p>
              )}
            </article>

            <article className="mt-7 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <h2 className="text-xl font-bold text-slate-950">
                Contact Information
              </h2>
              <p className="mt-3 text-slate-600">
                Email: {university.contactEmail || "Not available"}
              </p>
              <p className="mt-2 text-slate-600">
                Phone: {university.contactPhone || "Not available"}
              </p>
            </article>

            <ReviewSection universityId={university.id} />
          </div>

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">
              University information
            </h2>

            <dl className="mt-6 space-y-5 text-sm">
              <div>
                <dt className="text-slate-500">Abbreviation</dt>
                <dd className="mt-1 font-semibold text-slate-900">
                  {university.shortName}
                </dd>
              </div>

              <div>
                <dt className="text-slate-500">Location</dt>
                <dd className="mt-1 font-semibold text-slate-900">
                  {university.location}, Cambodia
                </dd>
              </div>

              <div>
                <dt className="text-slate-500">Founding year</dt>
                <dd className="mt-1 font-semibold text-slate-900">
                  {university.foundingYear ?? "Not verified"}
                </dd>
              </div>

              <div>
                <dt className="text-slate-500">Institution type</dt>
                <dd className="mt-1 font-semibold text-slate-900">
                  {university.type}
                </dd>
              </div>

              <div>
              <dt className="text-slate-500">Official website</dt>
              <dd className="mt-1 font-semibold text-blue-600">
                {university.website ? (
                  <a
                    href={university.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    Visit website →
                  </a>
                ) : (
                  "Not available"
                )}
              </dd>
            </div>


            </dl>

            <Link
              href="/universities"
              className="mt-7 block rounded-xl border border-blue-200 py-3 text-center text-sm font-bold text-blue-900 transition hover:bg-blue-950 hover:text-white"
            >
              Explore other universities →
            </Link>
          </aside>
        </section>
      </main>

      <Footer />
    </>
  );
}
