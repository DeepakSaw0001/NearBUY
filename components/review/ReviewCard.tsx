import { formatDate } from "@/lib/utils";
import type { ReviewWithUser } from "@/types/review";

interface ReviewCardProps {
  review: ReviewWithUser;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      {/* Header */}
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-600">
            {review.user.name.charAt(0).toUpperCase()}
          </div>
          <span className="font-medium text-slate-800">{review.user.name}</span>
        </div>
        <span className="text-xs text-slate-400">{formatDate(review.createdAt)}</span>
      </div>

      {/* Stars */}
      <div className="mb-2 flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className={i < review.rating ? "text-yellow-400" : "text-slate-200"}>
            ★
          </span>
        ))}
      </div>

      {/* Comment */}
      {review.comment && (
        <p className="text-sm text-slate-600">{review.comment}</p>
      )}
    </div>
  );
}