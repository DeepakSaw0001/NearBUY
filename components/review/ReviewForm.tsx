"use client";

import { useState }  from "react";
import { useAuth }   from "@/hooks/useAuth";
import { Button }    from "@/components/ui/Button";

interface ReviewFormProps {
  storeId:   string;
  onSuccess: () => void;
}

export function ReviewForm({ storeId, onSuccess }: ReviewFormProps) {
  const { isAuthed }    = useAuth();
  const [rating, setRating]   = useState(0);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");
  const [done, setDone]       = useState(false);

  if (!isAuthed) {
    return (
      <p className="rounded-lg bg-slate-50 p-3 text-sm text-slate-500">
        Please <a href="/login" className="text-blue-600 hover:underline">sign in</a> to leave a review.
      </p>
    );
  }

  if (done) {
    return (
      <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
        ✅ Review submitted. Thank you!
      </p>
    );
  }

  async function handleSubmit() {
    if (rating === 0) { setError("Please select a star rating."); return; }
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/reviews", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ storeId, rating, comment }),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Failed to submit");

      setDone(true);
      onSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <h3 className="mb-3 font-semibold text-slate-800">Leave a Review</h3>

      {/* Star picker */}
      <div className="mb-3 flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <button
            key={i}
            onClick={() => setRating(i + 1)}
            onMouseEnter={() => setHovered(i + 1)}
            onMouseLeave={() => setHovered(0)}
            className="text-2xl transition"
          >
            <span className={(hovered || rating) > i ? "text-yellow-400" : "text-slate-200"}>
              ★
            </span>
          </button>
        ))}
      </div>

      {/* Comment */}
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Share your experience (optional)"
        rows={3}
        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />

      {error && <p className="mt-2 text-xs text-red-500">{error}</p>}

      <Button
        onClick={handleSubmit}
        loading={loading}
        className="mt-3 w-full"
      >
        Submit Review
      </Button>
    </div>
  );
}