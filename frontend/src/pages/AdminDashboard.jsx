import { useState, useEffect } from 'react';
import { getPendingRestaurants, approveRestaurant, rejectRestaurant } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { CheckCircle, XCircle, Shield } from 'lucide-react';

const AdminDashboard = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPending();
  }, []);

  const fetchPending = async () => {
    try {
      const res = await getPendingRestaurants();
      setRestaurants(res.data.restaurants);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await approveRestaurant(id);
      setRestaurants(restaurants.filter((r) => r._id !== id));
      alert('Restaurant approved successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Error approving restaurant');
    }
  };

  const handleReject = async (id) => {
    if (!window.confirm('Reject and delete this restaurant?')) return;

    try {
      await rejectRestaurant(id);
      setRestaurants(restaurants.filter((r) => r._id !== id));
      alert('Restaurant rejected and removed.');
    } catch (err) {
      alert(err.response?.data?.message || 'Error rejecting restaurant');
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 via-pink-50 to-red-50 py-8 sm:py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Shield size={40} className="text-purple-600" />
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-1">Manage pending restaurant submissions</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
            Pending Restaurants ({restaurants.length})
          </h2>
          <p className="text-gray-600">Review and approve new restaurant submissions</p>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : restaurants.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <div className="text-6xl mb-4">✅</div>
            <p className="text-xl text-gray-600">No pending restaurants</p>
            <p className="text-gray-500 mt-2">All submissions have been reviewed</p>
          </div>
        ) : (
          <div className="space-y-6">
            {restaurants.map((restaurant) => (
              <div key={restaurant._id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  <img src={ restaurant.images?.[0] ? `http://localhost:5000/${restaurant.images[0]}` : 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400' }
                    alt={restaurant.name}
                    className="w-full md:w-72 h-56 md:h-auto object-cover"
                    />
                  <div className="flex-1 p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{restaurant.name}</h3>
                    <p className="text-gray-600 mb-4">{restaurant.description}</p>
                    
                    <div className="mb-4">
                      <p className="text-sm text-gray-500 mb-1">
                        <span className="font-semibold">Owner:</span> {restaurant.owner?.name}
                      </p>
                      <p className="text-sm text-gray-500 mb-1">
                        <span className="font-semibold">Email:</span> {restaurant.owner?.email}
                      </p>
                      <p className="text-sm text-gray-500">
                        <span className="font-semibold">Location:</span> {restaurant.location}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {restaurant.categories?.map((cat, idx) => (
                        <span key={idx} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
                          {cat}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={() => handleApprove(restaurant._id)}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                      >
                        <CheckCircle size={20} />
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(restaurant._id)}
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                      >
                        <XCircle size={20} />
                        Reject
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

export default AdminDashboard;
