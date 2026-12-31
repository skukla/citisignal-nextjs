export function convertRatingToStars(rating: number, maxRating: number = 100): number {
  if (rating < 0 || maxRating <= 0) return 0;
  if (rating > maxRating) return 5;

  return (rating / maxRating) * 5;
}

export function getFilledStars(rating: number, maxRating: number = 100): number {
  const starRating = convertRatingToStars(rating, maxRating);
  return Math.floor(starRating);
}

export function formatRatingDisplay(
  rating: number,
  maxRating: number = 100,
  decimals: number = 1
): string {
  const starRating = convertRatingToStars(rating, maxRating);
  return starRating.toFixed(decimals);
}

export function formatReviewCount(count: number): string {
  if (count === 0) return 'No reviews';
  if (count === 1) return '1 review';

  return `${count.toLocaleString()} reviews`;
}
