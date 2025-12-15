import { useState, useEffect } from 'react';
import { getRestaurants } from '../services/api';
import RestaurantCard from '../components/RestaurantCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { Search } from 'lucide-react';

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'BBQ', 'Desi', 'Pakistani', 'Fast Food', 'Chinese', 'Italian', 'Desserts'];

  useEffect(() => {
    fetchRestaurants();
  }, [search, category]);

  const fetchRestaurants = async () => {
    try {
      setLoading(true);
      const params = {};
      if (search) params.search = search;
      if (category && category !== 'All') params.category = category;

      const res = await getRestaurants(params);
      setRestaurants(res.data.restaurants);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 via-pink-50 to-red-50">
      {/* Hero Section */}
      <div className="bg-linear-to-r from-red-600 to-purple-600 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 animate-fade-in">
              Discover Amazing Restaurants
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl mb-8 text-white opacity-90">
              Find, review, and share your favorite dining experiences
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <div className="flex items-center bg-white rounded-full shadow-2xl px-4 sm:px-6 py-3 sm:py-4">
                <Search className="text-gray-400 mr-3 shrink-0" size={24} />
                <input
                  type="text"
                  placeholder="Search for restaurants..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="flex-1 outline-none text-gray-800 text-base sm:text-lg"
                />
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-6 sm:mt-8 px-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat === 'All' ? '' : cat)}
                  className={`px-4 sm:px-6 py-2 rounded-full font-semibold transition-all duration-200 text-sm sm:text-base ${
                    (cat === 'All' && !category) || category === cat
                      ? 'bg-white text-red-600 shadow-lg scale-105'
                      : 'bg-white bg-opacity-20 text-white hover:bg-opacity-30'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Restaurants Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">
          {search ? `Results for "${search}"` : category ? `${category} Restaurants` : 'All Restaurants'}
        </h2>

        {loading ? (
          <LoadingSpinner />
        ) : restaurants.length === 0 ? (
          <div className="text-center py-16 sm:py-20">
            <div className="text-6xl sm:text-8xl mb-4">🍽️</div>
            <p className="text-xl sm:text-2xl text-gray-600 font-semibold">No restaurants found</p>
            <p className="text-gray-500 mt-2">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {restaurants.map((restaurant) => (
              <RestaurantCard key={restaurant._id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
