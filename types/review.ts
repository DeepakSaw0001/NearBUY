export interface Review {
  id: string;
  userId: string;
  storeId: string;
  rating: number;   // 1–5
  comment: string | null;
  createdAt: Date;
}

// Review with author info (for display)
export interface ReviewWithUser extends Review {
  user: {
    id: string;
    name: string;
  };
}

// For submitting a review
export interface CreateReviewInput {
  storeId: string;
  rating: number;
  comment?: string;
}

// Store's aggregated rating summary
export interface RatingSummary {
  average: number;
  count: number;
  breakdown: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
}