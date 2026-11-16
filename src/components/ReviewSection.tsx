
"use client";

import { useCallback, useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

type Review = {
  id: number;
  authorName: string;
  rating: number;
  content: string;
  createdAt: string;
};

export default function ReviewSection({
  universityId,
}: {
  universityId: number;
}) {
  const { language } = useLanguage();
  const isKhmer = language === "km";

  const labels = {
    feedback: isKhmer ? "មតិយោបល់ពីនិស្សិត" : "Student feedback",
    reviews: isKhmer ? "ការវាយតម្លៃពីនិស្សិត" : "Student reviews",
    description: isKhmer
      ? "បទពិសោធន៍ពិតជួយឱ្យនិស្សិតធ្វើការសម្រេចចិត្តបានកាន់តែប្រសើរ។"
      : "Real experiences help students make better decisions.",
    review: isKhmer ? "ការវាយតម្លៃ" : "Review",
    reviewPlural: isKhmer ? "ការវាយតម្លៃ" : "Reviews",
    share: isKhmer ? "ចែករំលែកបទពិសោធន៍របស់អ្នក" : "Share your experience",
    help: isKhmer
      ? "ជួយនិស្សិតផ្សេងទៀតឱ្យស្វែងយល់អំពីសាកលវិទ្យាល័យនេះ។"
      : "Help other students learn about this university.",
    name: isKhmer ? "ឈ្មោះដែលត្រូវបង្ហាញ" : "Your display name",
    namePlaceholder: isKhmer ? "បញ្ចូលឈ្មោះរបស់អ្នក" : "Enter your name",
    rating: isKhmer
      ? "តើអ្នកវាយតម្លៃសាកលវិទ្យាល័យនេះប៉ុន្មានផ្កាយ?"
      : "How would you rate this university?",
    experience: isKhmer ? "បទពិសោធន៍របស់អ្នក" : "Your experience",
    commentPlaceholder: isKhmer
      ? "ចែករំលែកអំពីគ្រូបង្រៀន សម្ភារៈសិក្សា មុខជំនាញ និងបរិយាកាសក្នុងបរិវេណសាកលវិទ្យាល័យ..."
      : "Tell other students about the teachers, facilities, courses, campus environment...",
    submitting: isKhmer ? "កំពុងបញ្ជូន..." : "Submitting...",
    submit: isKhmer ? "បញ្ជូនការវាយតម្លៃ →" : "Submit your review →",
    recent: isKhmer ? "ការវាយតម្លៃថ្មីៗ" : "Recent reviews",
    newest: isKhmer ? "ថ្មីបំផុតមុន" : "Newest first",
    loading: isKhmer ? "កំពុងផ្ទុកការវាយតម្លៃ..." : "Loading reviews...",
    noReviews: isKhmer ? "មិនទាន់មានការវាយតម្លៃទេ" : "No reviews yet",
    first: isKhmer
      ? "ចែករំលែកបទពិសោធន៍របស់អ្នកមុនគេ!"
      : "Be the first student to share your experience!",
    loadError: isKhmer
      ? "មិនអាចផ្ទុកការវាយតម្លៃបានទេ។ សូមព្យាយាមម្ដងទៀត។"
      : "Unable to load reviews. Please try again.",
    success: isKhmer
      ? "អរគុណ! ការវាយតម្លៃរបស់អ្នកត្រូវបានបញ្ជូនដោយជោគជ័យ។"
      : "Thank you! Your review was submitted successfully.",
    submitError: isKhmer
      ? "មិនអាចបញ្ជូនការវាយតម្លៃបានទេ។"
      : "Could not submit review",
    somethingWrong: isKhmer
      ? "មានបញ្ហាមួយបានកើតឡើង។"
      : "Something went wrong",
  };

  const [reviews, setReviews] = useState<Review[]>([]);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadReviews = useCallback(async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `/api/reviews?universityId=${universityId}`
      );

      if (!response.ok) {
        throw new Error("Could not load reviews");
      }

      const data = await response.json();
      setReviews(data);
      setError("");
    } catch {
      setError(labels.loadError);
    } finally {
      setLoading(false);
    }
  }, [universityId, labels.loadError]);

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

  async function submitReview(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          universityId,
          name: name.trim(),
          rating,
          comment: comment.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || labels.submitError);
      }

      setReviews((previous) => [data, ...previous]);
      setName("");
      setComment("");
      setRating(5);
      setSuccess(labels.success);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : labels.somethingWrong
      );
    } finally {
      setSubmitting(false);
    }
  }

  function formatDate(date: string) {
    return new Date(date).toLocaleDateString(
      isKhmer ? "km-KH" : "en-GB",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );
  }

  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
            {labels.feedback}
          </p>

          <h2 className="mt-2 text-2xl font-black text-slate-950">
            {labels.reviews}
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {labels.description}
          </p>
        </div>

        <div className="rounded-xl bg-blue-50 px-4 py-3 text-center">
          <p className="text-2xl font-black text-blue-950">
            {reviews.length}
          </p>
          <p className="text-xs font-medium text-blue-700">
            {reviews.length === 1 ? labels.review : labels.reviewPlural}
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-2xl bg-slate-50 p-5 sm:p-6">
        <h3 className="text-lg font-bold text-slate-950">
          {labels.share}
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          {labels.help}
        </p>

        <form onSubmit={submitReview} className="mt-6 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-800">
              {labels.name}
            </label>

            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={labels.namePlaceholder}
              maxLength={50}
              required
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold text-slate-800">
              {labels.rating}
            </p>

            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`${star} / 5`}
                  aria-pressed={rating === star}
                  className={`text-3xl transition hover:scale-110 ${
                    star <= rating ? "text-amber-400" : "text-slate-300"
                  }`}
                >
                  ★
                </button>
              ))}

              <span className="ml-2 text-sm font-semibold text-slate-600">
                {rating}/5
              </span>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-800">
              {labels.experience}
            </label>

            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={labels.commentPlaceholder}
              rows={4}
              maxLength={1000}
              required
              className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <p className="mt-1 text-right text-xs text-slate-400">
              {comment.length}/1000{" "}
              {isKhmer ? "តួអក្សរ" : "characters"}
            </p>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 p-3 text-sm text-red-600"
            >
              {error}
            </p>
          )}

          {success && (
            <p
              role="status"
              className="rounded-xl bg-green-50 p-3 text-sm text-green-700"
            >
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-blue-950 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            {submitting ? labels.submitting : labels.submit}
          </button>
        </form>
      </div>

      <div className="mt-9">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h3 className="text-lg font-bold text-slate-950">
            {labels.recent}
          </h3>

          <span className="text-xs font-medium text-slate-400">
            {labels.newest}
          </span>
        </div>

        {loading ? (
          <p className="py-10 text-center text-sm text-slate-500">
            {labels.loading}
          </p>
        ) : reviews.length === 0 ? (
          <div className="py-12 text-center">
            <div className="text-4xl">💬</div>
            <h4 className="mt-3 font-bold text-slate-800">
              {labels.noReviews}
            </h4>
            <p className="mt-1 text-sm text-slate-500">
              {labels.first}
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="rounded-2xl border border-slate-100 bg-white p-5 transition hover:border-blue-100 hover:shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-black uppercase text-blue-900">
                    {review.authorName.trim().charAt(0)}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-bold text-slate-900">
                        {review.authorName}
                      </h4>

                      <span className="text-xs text-slate-400">
                        {formatDate(review.createdAt)}
                      </span>
                    </div>

                    <div
                      className="mt-1 text-sm tracking-wide"
                      aria-label={`${review.rating} / 5`}
                    >
                      <span className="text-amber-400">
                        {"★".repeat(review.rating)}
                      </span>
                      <span className="text-slate-200">
                        {"★".repeat(5 - review.rating)}
                      </span>
                    </div>

                    <p className="mt-3 whitespace-pre-wrap wrap-break-word text-sm leading-7 text-slate-600">
                      {review.content}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
