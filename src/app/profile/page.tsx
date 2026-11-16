

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

type Favorite = {
  id: number;
  university: {
    id: number;
    name: string;
    shortName: string;
    location: string;
    logo: string | null;
  };
};

type Review = {
  id: number;
  authorName: string;
  rating: number;
  title: string | null;
  content: string;
  createdAt: string;
  university: {
    name: string;
    shortName: string;
    logo: string | null;
  };
};

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
};

export default function ProfilePage() {
  const { language } = useLanguage();
  const isKhmer = language === "km";

  const t = {
    title: isKhmer ? "ប្រវត្តិរូបរបស់ខ្ញុំ" : "My Profile",
    description: isKhmer
      ? "គ្រប់គ្រងព័ត៌មានគណនី CUR របស់អ្នក។"
      : "Manage your CUR account information.",
    loading: isKhmer ? "កំពុងផ្ទុកប្រវត្តិរូប..." : "Loading profile...",
    fullName: isKhmer ? "ឈ្មោះពេញ" : "Full name",
    email: isKhmer ? "អាសយដ្ឋានអ៊ីមែល" : "Email address",
    role: isKhmer ? "តួនាទីគណនី" : "Account role",
    saving: isKhmer ? "កំពុងរក្សាទុក..." : "Saving...",
    save: isKhmer ? "រក្សាទុកការផ្លាស់ប្តូរ" : "Save Changes",
    updated: isKhmer
      ? "បានធ្វើបច្ចុប្បន្នភាពប្រវត្តិរូបដោយជោគជ័យ!"
      : "Profile updated successfully!",
    updateError: isKhmer
      ? "មិនអាចធ្វើបច្ចុប្បន្នភាពប្រវត្តិរូបបានទេ។"
      : "Could not update profile.",
    somethingWrong: isKhmer
      ? "មានបញ្ហាមួយបានកើតឡើង។ សូមព្យាយាមម្ដងទៀត។"
      : "Something went wrong. Please try again.",
    favorites: isKhmer
      ? "សាកលវិទ្យាល័យដែលខ្ញុំចូលចិត្ត ❤️"
      : "My Favorite Universities ❤️",
    favorite: isKhmer ? "ដែលចូលចិត្ត" : "Favorites",
    noFavorites: isKhmer
      ? "អ្នកមិនទាន់បានរក្សាទុកសាកលវិទ្យាល័យណាមួយទេ។"
      : "You haven't saved any universities yet.",
    explore: isKhmer ? "ស្វែងរកសាកលវិទ្យាល័យ" : "Explore Universities",
    viewUniversity: isKhmer ? "មើលសាកលវិទ្យាល័យ →" : "View university →",
    myReviews: isKhmer ? "ការវាយតម្លៃរបស់ខ្ញុំ" : "My Reviews",
    noReviews: isKhmer
      ? "អ្នកមិនទាន់បានសរសេរការវាយតម្លៃនៅឡើយទេ។"
      : "You haven't written any reviews yet.",
    review: isKhmer ? "ការវាយតម្លៃ" : "Reviews",
    signInMessage: isKhmer
      ? "សូមចូលគណនីដើម្បីមើលប្រវត្តិរូបរបស់អ្នក។"
      : "Please sign in to view your profile.",
    signIn: isKhmer ? "ចូលគណនី" : "Sign in",
  };

  const [user, setUser] = useState<User | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [reviews, setReviews] = useState<Review[]>([]);
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProfile() {
      try {
        const [profileResponse, reviewsResponse, favoritesResponse] =
          await Promise.all([
            fetch("/api/me"),
            fetch("/api/reviews?mine=true"),
            fetch("/api/favorites"),
          ]);

        const profileData = await profileResponse.json();

        if (profileResponse.ok && profileData.user) {
          setUser(profileData.user);
          setName(profileData.user.name);
          setEmail(profileData.user.email);
        }

        if (reviewsResponse.ok) {
          const reviewsData = await reviewsResponse.json();
          setReviews(reviewsData);
        }

        if (favoritesResponse.ok) {
          const favoritesData = await favoritesResponse.json();
          setFavorites(favoritesData);
        }
      } catch (err) {
        console.error("Profile loading error:", err);
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

  async function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || t.updateError);
        return;
      }

      setUser(data.user);
      setName(data.user.name);
      setEmail(data.user.email);
      setMessage(t.updated);
    } catch {
      setError(t.somethingWrong);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <Navbar />

      <main className="min-h-[70vh] bg-slate-50 px-4 py-10 sm:px-6 sm:py-16">
        <div className="mx-auto w-full max-w-3xl">
          <h1 className="text-2xl font-black text-blue-950 sm:text-3xl">
            {t.title}
          </h1>

          <p className="mt-2 text-slate-500">
            {t.description}
          </p>

          {loading ? (
            <p className="mt-8">{t.loading}</p>
          ) : user ? (
            <>
              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-950 text-3xl font-bold text-white">
                  {user.name.charAt(0).toUpperCase()}
                </div>

                <h2 className="mt-5 text-xl font-bold text-slate-900 sm:text-2xl">
                  {user.name}
                </h2>

                <form onSubmit={handleSave} className="mt-6 space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      {t.fullName}
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      maxLength={50}
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      {t.email}
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">{t.role}</p>
                    <p className="font-semibold">{user.role}</p>
                  </div>

                  {message && (
                    <p className="text-sm font-medium text-green-600">
                      {message}
                    </p>
                  )}

                  {error && (
                    <p className="text-sm font-medium text-red-600">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-xl bg-blue-950 px-6 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
                  >
                    {saving ? t.saving : t.save}
                  </button>
                </form>
              </div>

              <section className="mt-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xl font-black text-blue-950 sm:text-2xl">
                    {t.favorites}
                  </h2>
                  <span className="rounded-full bg-rose-100 px-3 py-1 text-sm font-bold text-rose-700">
                    {favorites.length} {t.favorite}
                  </span>
                </div>

                {favorites.length === 0 ? (
                  <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-8 text-center">
                    <p className="font-semibold text-slate-700">
                      {t.noFavorites}
                    </p>
                    <Link
                      href="/universities"
                      className="mt-4 inline-block rounded-xl bg-blue-950 px-5 py-3 font-semibold text-white hover:bg-blue-800"
                    >
                      {t.explore}
                    </Link>
                  </div>
                ) : (
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {favorites.map((favorite) => (
                      <article
                        key={favorite.id}
                        className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:gap-4 sm:p-5"
                      >
                        {favorite.university.logo ? (
                          <Image
                            src={favorite.university.logo}
                            alt={`${favorite.university.name} logo`}
                            width={56}
                            height={56}
                            unoptimized
                            className="h-14 w-14 rounded-xl object-contain"
                          />
                        ) : (
                          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-950">
                            {favorite.university.shortName}
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <h3 className="font-bold text-blue-950">
                            {favorite.university.name}
                          </h3>
                          <p className="text-sm text-slate-500">
                            {favorite.university.location}
                          </p>
                          <Link
                            href={`/universities/${favorite.university.id}`}
                            className="mt-2 inline-block text-sm font-semibold text-blue-600 hover:underline"
                          >
                            {t.viewUniversity}
                          </Link>
                        </div>

                        <span className="text-xl">❤️</span>
                      </article>
                    ))}
                  </div>
                )}
              </section>

              <section className="mt-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xl font-black text-blue-950 sm:text-2xl">
                    {t.myReviews}
                  </h2>
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-bold text-blue-800">
                    {reviews.length} {t.review}
                  </span>
                </div>

                {reviews.length === 0 ? (
                  <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-8 text-center">
                    <p className="font-semibold text-slate-700">
                      {t.noReviews}
                    </p>
                    <Link
                      href="/universities"
                      className="mt-4 inline-block rounded-xl bg-blue-950 px-5 py-3 font-semibold text-white hover:bg-blue-800"
                    >
                      {t.explore}
                    </Link>
                  </div>
                ) : (
                  <div className="mt-5 space-y-4">
                    {reviews.map((review) => (
                      <article
                        key={review.id}
                        className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
                      >
                        <div className="flex items-center gap-4">
                          {review.university.logo ? (
                            <Image
                              src={review.university.logo}
                              alt={`${review.university.name} logo`}
                              width={56}
                              height={56}
                              unoptimized
                              className="h-14 w-14 rounded-xl bg-white object-contain p-1"
                            />
                          ) : (
                            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-900">
                              {review.university.shortName}
                            </div>
                          )}

                          <div>
                            <h3 className="font-bold text-blue-950">
                              {review.university.name}
                            </h3>
                            <p className="text-sm text-slate-500">
                              {new Date(review.createdAt).toLocaleDateString(
                                isKhmer ? "km-KH" : "en-GB"
                              )}
                            </p>
                          </div>
                        </div>

                        <p className="mt-4 text-lg text-yellow-500">
                          {"★".repeat(review.rating)}
                          <span className="text-slate-300">
                            {"★".repeat(5 - review.rating)}
                          </span>
                        </p>

                        {review.title && (
                          <h4 className="mt-2 font-bold text-slate-900">
                            {review.title}
                          </h4>
                        )}

                        <p className="mt-2 whitespace-pre-wrap text-slate-600">
                          {review.content}
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            </>
          ) : (
            <div className="mt-8 rounded-2xl bg-white p-8">
              <p className="text-slate-600">
                {t.signInMessage}
              </p>
              <Link
                href="/login"
                className="mt-5 inline-block rounded-xl bg-blue-950 px-6 py-3 font-semibold text-white"
              >
                {t.signIn}
              </Link>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}



