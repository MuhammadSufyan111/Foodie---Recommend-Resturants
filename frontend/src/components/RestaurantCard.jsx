import { useNavigate } from 'react-router-dom';
import { MapPin, Star } from 'lucide-react';

const RestaurantCard = ({ restaurant }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/restaurant/${restaurant._id}`)}
      className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-2"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={
            restaurant.images?.[0]
              ? `http://localhost:5000/${restaurant.images[0]}`
              : 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500'
          }
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {restaurant.categories?.slice(0, 2).map((cat, idx) => (
            <span key={idx} className="px-3 py-1 bg-white text-gray-800 text-xs font-semibold rounded-full shadow-md">
              {cat}
            </span>
          ))}
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2 truncate">{restaurant.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2 h-10">{restaurant.description}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center text-gray-500 text-sm">
            <MapPin size={16} className="mr-1 shrink-0" />
            <span className="truncate">{restaurant.location}</span>
          </div>

          {restaurant.reviewCount > 0 && (
            <div className="flex items-center space-x-1">
              <Star size={16} fill="#fbbf24" stroke="#fbbf24" />
              <span className="font-bold text-gray-900">{restaurant.averageRating.toFixed(1)}</span>
              <span className="text-gray-500 text-sm">({restaurant.reviewCount})</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;
