import { IoStar } from 'react-icons/io5';

interface RatingBadgeProps {
  rating: number;
  totalRatings: number;
}

export default function RatingBadge({ rating, totalRatings }: RatingBadgeProps) {
  return (
    <div className="inline-flex items-center gap-1.5 bg-gray-100 rounded-lg px-3 py-1.5">
      <span className="text-sm font-semibold text-gray-900">{rating}</span>
      <IoStar className="w-4 h-4 text-yellow-500" />
      <span className="text-xs text-gray-500">| {totalRatings} Ratings</span>
    </div>
  );
}
