export interface VerifiedReviewEntry {
  id: string;
  name: string;
  source: string;
  rating: number;
  excerpt: string;
  date: string;
  link?: string;
}

/**
 * Traveller Reviews Data File
 * ---------------------------
 * Leave empty (`[]`) until Jibu Thomas supplies real, verified guest testimonials.
 * When empty, the homepage reviews section hides gracefully instead of rendering fake cards.
 */
export const VERIFIED_REVIEWS_DATA: VerifiedReviewEntry[] = [];
