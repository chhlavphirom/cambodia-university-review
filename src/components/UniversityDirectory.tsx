


"use client";

import { useEffect, useMemo, useState } from "react";
import UniversityCard from "@/components/UniversityCard";
import type { University } from "@/types/university";
import { useLanguage } from "@/context/LanguageContext";

type RatingSummary = {
  universityId: number;
  averageRating: number;
  reviewCount: number;
};

export default function UniversityDirectory() {
  const { language } = useLanguage();
  const isKhmer = language === "km";

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All locations");
  const [type, setType] = useState("All types");
  const [sortBy, setSortBy] = useState("name");
  const [currentPage, setCurrentPage] = useState(1);
  const [universities, setUniversities] = useState<University[]>([]);

  useEffect(() => {
    async function loadUniversities() {
      try {
        const response = await fetch("/api/universities");

        if (!response.ok) {
          throw new Error("Failed to load universities.");
        }

        const data: University[] = await response.json();
        setUniversities(data);
      } catch (error) {
        console.error("University loading error:", error);
      }
    }

    loadUniversities();
  }, []);

  const [ratings, setRatings] = useState<
    Record<number, { averageRating: number; reviewCount: number }>
  >({});

  useEffect(() => {
    async function loadRatings() {
      try {
        const response = await fetch("/api/reviews/summary");

        if (!response.ok) {
          throw new Error("Could not load ratings");
        }

        const data: RatingSummary[] = await response.json();

        const ratingMap: Record<
          number,
          { averageRating: number; reviewCount: number }
        > = {};

        data.forEach((item) => {
          ratingMap[item.universityId] = {
            averageRating: item.averageRating,
            reviewCount: item.reviewCount,
          };
        });

        setRatings(ratingMap);
      } catch (error) {
        console.error("Rating loading error:", error);
      }
    }

    loadRatings();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, location, type, sortBy]);

  const locations = [
    "All locations",
    ...Array.from(new Set(universities.map((u) => u.location))).sort(),
  ];

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    const results = universities.filter((u) => {
      const matchesSearch =
        !query ||
        u.name.toLowerCase().includes(query) ||
        u.shortName.toLowerCase().includes(query) ||
        u.location.toLowerCase().includes(query);

      const matchesLocation =
        location === "All locations" || u.location === location;

      const matchesType = type === "All types" || u.type === type;

      return matchesSearch && matchesLocation && matchesType;
    });

    return results.sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }

      if (sortBy === "rating") {
        return (
          (ratings[Number(b.id)]?.averageRating ?? 0) -
          (ratings[Number(a.id)]?.averageRating ?? 0)
        );
      }

      if (sortBy === "reviews") {
        return (
          (ratings[Number(b.id)]?.reviewCount ?? 0) -
          (ratings[Number(a.id)]?.reviewCount ?? 0)
        );
      }

      return 0;
    });
  }, [search, location, type, sortBy, ratings, universities]);

  const itemsPerPage = 6;
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const paginatedUniversities = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  function clearFilters() {
    setSearch("");
    setLocation("All locations");
    setType("All types");
  }

  const hasFilters =
    search !== "" ||
    location !== "All locations" ||
    type !== "All types";

  return (
    <div>
        <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 md:p-7">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-900">
            {isKhmer ? "ស្វែងរកសាកលវិទ្យាល័យរបស់អ្នក" : "Find your university"}
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {isKhmer
              ? "ស្វែងរក និងប្រៀបធៀបគ្រឹះស្ថានឧត្តមសិក្សានៅទូទាំងប្រទេសកម្ពុជា។"
              : "Search and compare higher education institutions across Cambodia."}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3">
          <label className="block md:col-span-1">
            <span className="mb-2 block text-sm font-semibold text-slate-700">
              {isKhmer ? "ស្វែងរកសាកលវិទ្យាល័យ" : "Search university"}
            </span>

            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 transition focus-within:border-blue-500 focus-within:bg-white">
              <span className="mr-3 text-lg text-slate-400">⌕</span>

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  isKhmer
                    ? "បញ្ចូលឈ្មោះសាកលវិទ្យាល័យ..."
                    : "Enter university name..."
                }
                className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-slate-400"
              />
            </div>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">
              {isKhmer ? "ខេត្ត / ក្រុង" : "Province / City"}
            </span>

            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500"
            >
              {locations.map((place) => (
                <option key={place} value={place}>
                  {place === "All locations"
                    ? isKhmer
                      ? "គ្រប់ទីតាំង"
                      : "All locations"
                    : place}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">
              {isKhmer ? "ប្រភេទសាកលវិទ្យាល័យ" : "University Type"}
            </span>

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-blue-500"
            >
              <option value="All types">
                {isKhmer ? "គ្រប់ប្រភេទ" : "All types"}
              </option>
              <option value="Public">{isKhmer ? "រដ្ឋ" : "Public"}</option>
              <option value="Private">{isKhmer ? "ឯកជន" : "Private"}</option>
            </select>
          </label>
        </div>
      </section>

      <div className="mt-8 flex flex-col items-stretch gap-4 sm:mt-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
            {isKhmer ? "បញ្ជីសាកលវិទ្យាល័យ" : "University directory"}
          </p>

          <h2 className="mt-2 text-2xl font-black text-slate-950">
            {isKhmer ? "ស្វែងរកសាកលវិទ្យាល័យ" : "Browse universities"}
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {isKhmer ? "បង្ហាញ" : "Showing"}{" "}
            <span className="font-bold text-slate-900">
              {filtered.length}
            </span>{" "}
            {isKhmer ? "ក្នុងចំណោម" : "of"} {universities.length}{" "}
            {isKhmer ? "គ្រឹះស្ថាន" : "institutions"}
          </p>
        </div>

        <div className="mt-2 w-full sm:mt-4 sm:w-auto">
          <label className="text-sm font-semibold text-slate-700">
            {isKhmer ? "តម្រៀបតាម" : "Sort by"}
          </label>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm sm:ml-3 sm:mt-0 sm:w-auto"
          >
            <option value="name">
              {isKhmer ? "ឈ្មោះ (A–Z)" : "Name (A–Z)"}
            </option>
            <option value="rating">
              {isKhmer ? "ពិន្ទុខ្ពស់ជាងគេ" : "Highest rating"}
            </option>
            <option value="reviews">
              {isKhmer ? "មានការវាយតម្លៃច្រើនជាងគេ" : "Most reviews"}
            </option>
          </select>
        </div>

        {hasFilters && (
          <button
            onClick={clearFilters}
            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
          >
            {isKhmer ? "សម្អាតតម្រងទាំងអស់ ✕" : "Clear all filters ✕"}
          </button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-5 grid min-w-0 grid-cols-1 gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {paginatedUniversities.map((university) => (
            <UniversityCard
              key={university.id}
              university={university}
              averageRating={ratings[university.id]?.averageRating ?? 0}
              reviewCount={ratings[university.id]?.reviewCount ?? 0}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white px-4 py-12 text-center sm:px-6 sm:py-20">
          <div className="text-5xl">🔍</div>

          <h3 className="mt-5 text-xl font-bold text-slate-900">
            {isKhmer ? "រកមិនឃើញសាកលវិទ្យាល័យទេ" : "No universities found"}
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            {isKhmer
              ? "សូមសាកល្បងឈ្មោះសាកលវិទ្យាល័យផ្សេង ឬផ្លាស់ប្តូរតម្រង។"
              : "Try another university name or change your filters."}
          </p>

          <button
            onClick={clearFilters}
            className="mt-6 rounded-xl bg-blue-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
          >
            {isKhmer ? "បង្ហាញសាកលវិទ្យាល័យទាំងអស់" : "Show all universities"}
          </button>
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4">
          <button
            onClick={() => setCurrentPage((page) => Math.max(page - 1, 1))}
            disabled={currentPage === 1}
            className="rounded-xl border px-5 py-2 text-sm font-semibold disabled:opacity-40"
          >
            {isKhmer ? "មុន" : "Previous"}
          </button>

          <span className="text-sm font-semibold text-slate-700">
            {isKhmer ? "ទំព័រ" : "Page"} {currentPage}{" "}
            {isKhmer ? "នៃ" : "of"} {totalPages}
          </span>

          <button
            onClick={() =>
              setCurrentPage((page) => Math.min(page + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="rounded-xl border px-5 py-2 text-sm font-semibold disabled:opacity-40"
          >
            {isKhmer ? "បន្ទាប់" : "Next"}
          </button>
        </div>
      )}
    </div>
  );
}

