import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyRestaurants, deleteRestaurant } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { Plus, Trash2, Settings, AlertCircle, CheckCircle } from 'lucide-react';

const MyRestaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const res = await getMyRestaurants();
      setRestaurants(res.data.restaurants);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this restaurant? This will also delete all menu items and reviews.')) return;

    try {
      await deleteRestaurant(id);
      setRestaurants(restaurants.filter((r) => r._id !== id));
      alert('Restaurant deleted successfully');
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting restaurant');
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 via-pink-50 to-red-50 py-8 sm:py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">My Restaurants</h1>
          <Link
            to="/create-restaurant"
            className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-md flex items-center justify-center gap-2"
          >
            <Plus size={20} />
            Create New
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : restaurants.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <div className="text-6xl mb-4">🍽️</div>
            <p className="text-xl text-gray-600 mb-6">You haven't created any restaurants yet.</p>
            <Link
              to="/create-restaurant"
              className="inline-block bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors shadow-md"
            >
              Create Your First Restaurant
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {restaurants.map((restaurant) => (
              <div key={restaurant._id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  <img
                        src={
                            restaurant.images?.[0]
                            ? `http://localhost:5000/${restaurant.images[0]}`
                            : 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400'
                        }
                        alt={restaurant.name}
                        className="w-full md:w-64 h-48 md:h-auto object-cover"
                        />
                  <div className="flex-1 p-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{restaurant.name}</h3>
                        {restaurant.isApproved ? (
                          <span className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                            <CheckCircle size={16} />
                            Approved
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-semibold">
                            <AlertCircle size={16} />
                            Pending Approval
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-4 line-clamp-2">{restaurant.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {restaurant.categories?.map((cat, idx) => (
                        <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                          {cat}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <Link
                        to={`/manage-menu/${restaurant._id}`}
                        className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                      >
                        <Settings size={18} />
                        Manage Menu
                      </Link>
                      <button
                        onClick={() => handleDelete(restaurant._id)}
                        className="flex-1 sm:flex-none bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                      >
                        <Trash2 size={18} />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyRestaurants;
