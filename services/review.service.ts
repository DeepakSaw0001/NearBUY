import { db } from "@/lib/db";
import type { CreateReviewInput, RatingSummary } from "@/types/review";

export async function createReview(userId: string, input: CreateReviewInput) {
  // One review per user per store
  const existing = await db.review.findFirst({
    where: { userId, storeId: input.storeId },
  });

  if (existing) throw new Error("You have already reviewed this store.");

  return db.review.create({
    data: {
      userId,
      storeId: input.storeId,
      rating:  input.rating,
      comment: input.comment,
    },
    include: {
      user: { select: { id: true, name: true } },
    },
  });
}

export async function getStoreReviews(storeId: string) {
  return db.review.findMany({
    where:   { storeId },
    include: { user: { select: { id: true, name: true } } },
    orderBy: { createdAt: "desc" },
  });
}

export async function getStorRatingSummary(storeId: string): Promise<RatingSummary> {
  const reviews = await db.review.findMany({
    where:  { storeId },
    select: { rating: true },
  });

  const count = reviews.length;
  const breakdown = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

  reviews.forEach((r: { rating: number }) => {
    breakdown[r.rating as keyof typeof breakdown]++;
  });

  const average = count
    ? reviews.reduce((s: number, r: { rating: number }) => s + r.rating, 0) / count
    : 0;

  return { average, count, breakdown };
}

export async function deleteReview(reviewId: string, userId: string) {
  const review = await db.review.findUnique({ where: { id: reviewId } });
  if (!review)            throw new Error("Review not found.");
  if (review.userId !== userId) throw new Error("Not authorized.");

  return db.review.delete({ where: { id: reviewId } });
}