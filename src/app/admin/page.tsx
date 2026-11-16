

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

type Stats = {
  totalUniversities: number;
  totalUsers: number;
  totalReviews: number;
  totalFavorites: number;
};

export default function AdminPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const isKhmer = language === "km";

  const [stats, setStats] = useState<Stats>({
    totalUniversities: 0,
    totalUsers: 0,
    totalReviews: 0,
    totalFavorites: 0,
  });

  const [checking, setChecking] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function checkAdmin() {
      try {
        const response = await fetch("/api/me");

        if (!response.ok) {
          router.replace("/login");
          return;
        }

        const data = await response.json();

        if (data.user?.role !== "ADMIN") {
          router.replace("/");
          return;
        }

        setChecking(false);

        const statsResponse = await fetch("/api/admin/stats");

        if (!statsResponse.ok) {
          throw new Error("Failed to load statistics.");
        }

        const statsData = await statsResponse.json();
        setStats(statsData);
      } catch (error) {
        console.error(error);
        setError(
          isKhmer
            ? "មិនអាចផ្ទុកស្ថិតិផ្ទាំងគ្រប់គ្រងបានទេ។"
            : "Unable to load dashboard statistics."
        );
      } finally {
        setChecking(false);
        setLoading(false);
      }
    }

    checkAdmin();
  }, [router, isKhmer]);

  if (checking) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-gray-600">
          {isKhmer
            ? "កំពុងពិនិត្យសិទ្ធិអ្នកគ្រប់គ្រង..."
            : "Checking admin access..."}
        </p>
      </main>
    );
  }

  const cards = [
    {
      title: isKhmer ? "សាកលវិទ្យាល័យសរុប" : "Total Universities",
      value: stats.totalUniversities,
    },
    {
      title: isKhmer ? "អ្នកប្រើប្រាស់សរុប" : "Total Users",
      value: stats.totalUsers,
    },
    {
      title: isKhmer ? "ការវាយតម្លៃសរុប" : "Total Reviews",
      value: stats.totalReviews,
    },
    {
      title: isKhmer ? "ចំណូលចិត្តសរុប" : "Total Favorites",
      value: stats.totalFavorites,
    },
  ];

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-bold text-gray-900">
          {isKhmer ? "ផ្ទាំងគ្រប់គ្រង" : "Admin Dashboard"}
        </h1>

        <p className="mt-2 text-gray-600">
          {isKhmer
            ? "សូមស្វាគមន៍មកកាន់ប្រព័ន្ធគ្រប់គ្រង Cambodia University Review។"
            : "Welcome to Cambodia University Review administration."}
        </p>

        {error && (
          <p className="mt-4 text-red-600">{error}</p>
        )}

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <div
              key={card.title}
              className="rounded-xl bg-white p-6 shadow-sm"
            >
              <h2 className="text-sm font-medium text-gray-500">
                {card.title}
              </h2>

              <p className="mt-3 text-3xl font-bold text-gray-900">
                {loading ? "..." : card.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

