

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { University } from "@/types/university";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function UniversityCard({
  university,
  averageRating,
  reviewCount,
}: {
  university: University;
  averageRating: number;
  reviewCount: number;
}) {
  const { language } = useLanguage();
  const isKhmer = language === "km";

  const [logoFailed, setLogoFailed] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [favoriteLoading, setFavoriteLoading] = useState(false);

  const hasLogo = Boolean(university.logo) && !logoFailed;

  useEffect(() => {
    async function checkFavorite() {
      try {
        const response = await fetch("/api/favorites");

        if (response.status === 401) {
          setIsLoggedIn(false);
          return;
        }

        if (!response.ok) return;

        const favorites = await response.json();

        setIsLoggedIn(true);
        setIsFavorite(
          favorites.some(
            (favorite: { universityId: number }) =>
              favorite.universityId === university.id
          )
        );
      } catch {
        console.error("Could not check favorites.");
      }
    }

    checkFavorite();
  }, [university.id]);

  async function toggleFavorite() {
    if (isLoggedIn !== true || favoriteLoading) return;

    setFavoriteLoading(true);

    try {
      const response = await fetch(
        isFavorite
          ? `/api/favorites?universityId=${university.id}`
          : "/api/favorites",
        {
          method: isFavorite ? "DELETE" : "POST",
          headers: { "Content-Type": "application/json" },
          ...(isFavorite
            ? {}
            : { body: JSON.stringify({ universityId: university.id }) }),
        }
      );

      if (!response.ok) {
        throw new Error("Could not update favorite.");
      }

      setIsFavorite(!isFavorite);
    } catch {
      alert(
        isKhmer
          ? "មិនអាចកែប្រែសាកលវិទ្យាល័យដែលចូលចិត្តបានទេ។ សូមព្យាយាមម្ដងទៀត។"
          : "Could not update favorite. Please try again."
      );
    } finally {
      setFavoriteLoading(false);
    }
  }

  const labels = {
    location: isKhmer ? "ទីតាំង" : "Location",
    established: isKhmer ? "ឆ្នាំបង្កើត" : "Established",
    institutionType: isKhmer ? "ប្រភេទស្ថាប័ន" : "Institution type",
    public: isKhmer ? "រដ្ឋ" : "Public",
    private: isKhmer ? "ឯកជន" : "Private",
    notVerified: isKhmer ? "មិនទាន់ផ្ទៀងផ្ទាត់" : "Not verified",
    review: isKhmer ? "ការវាយតម្លៃ" : "review",
    reviews: isKhmer ? "ការវាយតម្លៃ" : "reviews",
    noReviews: isKhmer ? "មិនទាន់មានការវាយតម្លៃទេ" : "No reviews yet",
    viewUniversity: isKhmer ? "មើលព័ត៌មានសាកលវិទ្យាល័យ" : "View university",
    addFavorite: isKhmer
      ? "បន្ថែមទៅក្នុងចំណូលចិត្ត"
      : "Add to favorites",
    removeFavorite: isKhmer
      ? "ដកចេញពីចំណូលចិត្ត"
      : "Remove from favorites",
    signInFavorite: isKhmer
      ? "ចូលគណនីដើម្បីរក្សាទុកចំណូលចិត្ត"
      : "Sign in to save favorites",
  };

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl">
      <div className="p-4 sm:p-6">
        {/* University logo and name */}
        <div className="flex items-start gap-3 sm:gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-blue-50 ring-1 ring-blue-100 sm:h-16 sm:w-16 sm:rounded-2xl">
            {hasLogo ? (
              <Image
                src={university.logo!}
                alt={`${university.name} logo`}
                width={64}
                height={64}
                onError={() => setLogoFailed(true)}
                unoptimized
                className="h-full w-full object-contain p-2"
              />
            ) : (
              <span className="text-base font-black text-blue-950 sm:text-lg">
                {university.shortName}
              </span>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 sm:text-xs">
                  {university.shortName}
                </span>

                <h3 className="mt-1 wrap-break-word text-sm font-bold leading-snug text-slate-900 transition group-hover:text-blue-800 sm:text-base">
                  {university.name}
                </h3>
              </div>

              {isLoggedIn === true && (
                <button
                  type="button"
                  onClick={toggleFavorite}
                  disabled={favoriteLoading}
                  aria-label={
                    isFavorite ? labels.removeFavorite : labels.addFavorite
                  }
                  title={
                    isFavorite ? labels.removeFavorite : labels.addFavorite
                  }
                  className="shrink-0 rounded-full bg-rose-50 p-2 text-lg transition hover:scale-110 disabled:opacity-50 sm:text-xl"
                >
                  {isFavorite ? "❤️" : "🤍"}
                </button>
              )}

              {isLoggedIn === false && (
                <Link
                  href="/login"
                  title={labels.signInFavorite}
                  aria-label={labels.signInFavorite}
                  className="shrink-0 rounded-full bg-rose-50 p-2 text-lg transition hover:scale-110 sm:text-xl"
                >
                  🤍
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="mt-4 min-h-12 text-sm leading-6 text-slate-500 sm:mt-5">
          {university.description}
        </p>

        {/* University information */}
        <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 sm:mt-5 sm:space-y-4 sm:pt-5">
          <div className="flex items-start justify-between gap-3">
            <span className="text-xs text-slate-500 sm:text-sm">
              {labels.location}
            </span>
            <span className="min-w-0 text-right text-xs font-semibold text-slate-800 sm:text-sm">
              {university.location}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-slate-500 sm:text-sm">
              {labels.established}
            </span>
            <span className="text-right text-xs font-semibold text-slate-800 sm:text-sm">
              {university.foundingYear ?? labels.notVerified}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-slate-500 sm:text-sm">
              {labels.institutionType}
            </span>
            <span
              className={
                university.type === "Public"
                  ? "rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 sm:px-3"
                  : "rounded-full bg-violet-50 px-2.5 py-1 text-xs font-bold text-violet-700 sm:px-3"
              }
            >
              {university.type === "Public"
                ? labels.public
                : labels.private}
            </span>
          </div>
        </div>

        {/* Ratings */}
        <div className="mt-4 flex min-w-0 items-center gap-2 rounded-xl bg-slate-50 px-3 py-3 sm:mt-5">
          <span className="shrink-0 text-lg">⭐</span>

          {reviewCount > 0 ? (
            <>
              <span className="shrink-0 text-sm font-bold text-slate-900">
                {averageRating.toFixed(1)}/5
              </span>
              <span className="min-w-0 text-xs text-slate-500">
                ({reviewCount}{" "}
                {reviewCount === 1 ? labels.review : labels.reviews})
              </span>
            </>
          ) : (
            <span className="text-xs font-medium text-slate-500">
              {labels.noReviews}
            </span>
          )}
        </div>
      </div>

      {/* View university button */}
      <div className="mt-auto px-4 pb-4 sm:px-6 sm:pb-6">
        <Link
          href={`/universities/${university.id}`}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-950 px-3 py-3 text-center text-xs font-bold text-white transition hover:bg-blue-800 sm:px-4 sm:text-sm"
        >
          {labels.viewUniversity}
          <span className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </article>
  );
}

