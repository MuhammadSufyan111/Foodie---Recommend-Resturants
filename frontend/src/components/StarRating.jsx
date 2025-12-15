import { Star } from 'lucide-react';

const StarRating = ({ rating, onRate, interactive = false, size = 20 }) => {
  return (
    <div className="flex items-center space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          fill={star <= rating ? '#fbbf24' : 'none'}
          stroke={star <= rating ? '#fbbf24' : '#d1d5db'}
          className={`${interactive ? 'cursor-pointer hover:scale-110 transition-transform' : ''}`}
          onClick={() => interactive && onRate(star)}
        />
      ))}
    </div>
  );
};

export default StarRating;
