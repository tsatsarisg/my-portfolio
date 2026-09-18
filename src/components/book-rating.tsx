import { Star } from "lucide-react";

export function BookRating({ rating }: { rating?: number }) {
  if (rating === undefined) return <span className="text-sm text-gray-500 dark:text-gray-400">Not rated yet</span>;

  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`Rated ${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} aria-hidden="true" className={`h-4 w-4 ${index < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300 dark:text-gray-600"}`} />
      ))}
    </span>
  );
}
