


"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

type RatingSummary = {
  universityId: number;
  averageRating: number;
  reviewCount: number;
  breakdown: {
    rating: number;
    count: number;
  }[];
};

export default function UniversityRatingSummary({
  universityId,
}: {
  universityId: number;
}) {
  const { language } = useLanguage();
  const isKhmer = language === "km";

  const [summary, setSummary] = useState<RatingSummary | null>(null);

  useEffect(() => {
    async function loadRating() {
      try {
        const response = await fetch("/api/reviews/summary");

        if (!response.ok) {
          throw new Error("Could not load ratings");
        }

        const data: RatingSummary[] = await response.json();

        const result = data.find(
          (item) => item.universityId === universityId
        );

        setSummary(
          result ?? {
            universityId,
            averageRating: 0,
            reviewCount: 0,
            breakdown: [1, 2, 3, 4, 5].map((rating) => ({
              rating,
              count: 0,
            })),
          }
        );
      } catch (error) {
        console.error("Could not load university rating:", error);
      }
    }

    loadRating();
  }, [universityId]);

  if (!summary) {
    return (
      <p className="mt-3 text-sm text-blue-200">
        {isKhmer ? "កំពុងផ្ទុកការវាយតម្លៃ..." : "Loading ratings..."}
      </p>
    );
  }

  return (
    <div className="mt-5 max-w-md rounded-2xl border border-white/10 bg-white/10 p-5">
      <h3 className="font-bold text-white">
        {isKhmer ? "ការវាយតម្លៃពីនិស្សិត" : "Student rating"}
      </h3>

      <div className="mt-4 flex items-center gap-4">
        <span className="text-4xl font-black text-white">
          {summary.reviewCount > 0
            ? summary.averageRating.toFixed(1)
            : "—"}
        </span>

        <div>
          <p className="text-lg tracking-wider text-amber-400">
            {summary.reviewCount > 0 ? "★★★★★" : "☆☆☆☆☆"}
          </p>

          <p className="mt-1 text-xs text-blue-200">
            {isKhmer
              ? `ផ្អែកលើការវាយតម្លៃចំនួន ${summary.reviewCount}`
              : `Based on ${summary.reviewCount} ${
                  summary.reviewCount === 1 ? "review" : "reviews"
                }`}
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        {[5, 4, 3, 2, 1].map((star) => {
          const count =
            summary.breakdown.find(
              (item) => item.rating === star
            )?.count ?? 0;

          const percentage =
            summary.reviewCount > 0
              ? (count / summary.reviewCount) * 100
              : 0;

          return (
            <div key={star} className="flex items-center gap-3">
              <span className="w-10 text-xs text-blue-100">
                {star} {isKhmer ? "ផ្កាយ" : "star"}
              </span>

              <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-amber-400 transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <span className="w-5 text-right text-xs text-blue-100">
                {count}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}


