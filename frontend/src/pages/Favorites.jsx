import { useState, useEffect } from 'react';
import { getMyFavorites } from '../services/api';
import RestaurantCard from '../components/RestaurantCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { Heart } from 'lucide-react';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const res = await getMyFavorites();
      setFavorites(res.data.favorites);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 via-pink-50 to-red-50 py-8 sm:py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Heart size={40} className="text-red-600 fill-red-600" />
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">My Favorites</h1>
            <p className="text-gray-600 mt-1">Your saved restaurants</p>
          </div>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : favorites.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <Heart size={80} className="mx-auto text-gray-300 mb-4" />
            <p className="text-xl text-gray-600 mb-2">No favorites yet</p>
            <p className="text-gray-500">Start adding restaurants to your favorites!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {favorites.map((fav) => (
              <RestaurantCard key={fav._id} restaurant={fav.restaurant} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
