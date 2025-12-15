import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getRestaurantById, createReview, addFavorite, removeFavorite } from '../services/api';
import { useAuth } from '../context/AuthContext';
import StarRating from '../components/StarRating';
import LoadingSpinner from '../components/LoadingSpinner';
import { MapPin, Heart } from 'lucide-react';

const RestaurantDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [review, setReview] = useState({ rating: 5, comment: '' });
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => {
    fetchRestaurant();
  }, [id]);

  const fetchRestaurant = async () => {
    try {
      const res = await getRestaurantById(id);
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFavorite = async () => {
    try {
      if (isFavorite) {
        await removeFavorite(id);
        setIsFavorite(false);
      } else {
        await addFavorite(id);
        setIsFavorite(true);
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating favorite');
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      await createReview({ restaurantId: id, ...review });
      setShowReviewForm(false);
      setReview({ rating: 5, comment: '' });
      fetchRestaurant();
      alert('Review submitted successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Error submitting review');
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!data) return <div className="text-center py-20 text-xl text-gray-600">Restaurant not found</div>;

  const { restaurant, menuItems, reviews } = data;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Image */}
      <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden">
            <img
            src={
                restaurant.images?.[0]
                ? `http://localhost:5000/${restaurant.images[0]}`
                : 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200'
            }
            alt={restaurant.name}
            className="w-full h-full object-cover"
            />

        <div className="absolute inset-0 bg-linear-to-t from-black via-black/50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 text-white">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">{restaurant.name}</h1>
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <div className="flex items-center space-x-2">
                <MapPin size={20} />
                <span className="text-sm sm:text-base md:text-lg">{restaurant.location}</span>
              </div>
              {restaurant.reviewCount > 0 && (
                <div className="flex items-center space-x-2">
                  <StarRating rating={Math.round(restaurant.averageRating)} />
                  <span className="text-sm sm:text-base md:text-lg font-semibold">{restaurant.averageRating.toFixed(1)}</span>
                  <span className="text-white/80 text-sm sm:text-base">({restaurant.reviewCount} reviews)</span>
                </div>
              )}
              {user && (
                <button
                  onClick={handleFavorite}
                  className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm px-3 sm:px-4 py-2 rounded-full transition-colors"
                >
                  <Heart size={20} fill={isFavorite ? '#ef4444' : 'none'} stroke={isFavorite ? '#ef4444' : 'white'} />
                  <span className="text-sm sm:text-base">{isFavorite ? 'Favorited' : 'Favorite'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* About */}
        <div className="bg-white rounded-xl shadow-md p-6 sm:p-8 mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">About</h2>
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-4">{restaurant.description}</p>
          <div className="flex flex-wrap gap-2">
            {restaurant.categories?.map((cat, idx) => (
              <span key={idx} className="px-3 sm:px-4 py-1.5 sm:py-2 bg-red-100 text-red-700 rounded-full text-xs sm:text-sm font-semibold">
                {cat}
              </span>
            ))}
          </div>
        </div>

        {/* Menu */}
        <div className="bg-white rounded-xl shadow-md p-6 sm:p-8 mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Menu</h2>
            {menuItems.length === 0 ? (
              <p className="text-gray-500 text-center py-10">No menu items available yet.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {menuItems.map((item) => (
                  <div key={item._id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                    {item.imageUrl && (
                      <img
                        src={`http://localhost:5000/${item.imageUrl}`}
                        alt={item.name}
                        className="w-full h-36 sm:h-40 object-cover"
                        onError={(e) => {
                          console.error('Menu item image failed to load:', e.target.src);
                          e.target.onerror = null; // Prevent infinite loop
                        }}
                      />
                    )}
                    <div className="p-4">
                      <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-1">{item.name}</h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xl sm:text-2xl font-bold text-red-600">Rs. {item.price}</span>
                        {item.category && (
                          <span className="px-2 sm:px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                            {item.category}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

        </div>

        {/* Reviews */}
        <div className="bg-white rounded-xl shadow-md p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Reviews ({reviews.length})</h2>
            {user && (
              <button
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors shadow-md"
              >
                Write a Review
              </button>
            )}
          </div>

          {showReviewForm && (
            <form onSubmit={handleReviewSubmit} className="bg-gray-50 p-4 sm:p-6 rounded-lg mb-6">
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Rating</label>
                <StarRating
                  rating={review.rating}
                  onRate={(rating) => setReview({ ...review, rating })}
                  interactive
                  size={32}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Comment</label>
                <textarea
                  required
                  value={review.comment}
                  onChange={(e) => setReview({ ...review, comment: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all outline-none"
                  placeholder="Share your experience..."
                  rows="4"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button 
                  type="button" 
                  onClick={() => setShowReviewForm(false)} 
                  className="w-full sm:w-auto px-6 py-2.5 font-semibold text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors shadow-md"
                >
                  Submit Review
                </button>
              </div>
            </form>
          )}

          <div className="space-y-4">
            {reviews.length === 0 ? (
              <p className="text-gray-500 text-center py-10">No reviews yet. Be the first to review!</p>
            ) : (
              reviews.map((rev) => (
                <div key={rev._id} className="border-b border-gray-200 pb-4 last:border-0">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-2 gap-2">
                    <div>
                      <h4 className="font-semibold text-gray-900">{rev.user?.name || 'Anonymous'}</h4>
                      <StarRating rating={rev.rating} size={16} />
                    </div>
                    <span className="text-sm text-gray-500">
                      {new Date(rev.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-700">{rev.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetail;
