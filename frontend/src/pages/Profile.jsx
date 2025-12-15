import { useAuth } from '../context/AuthContext';
import { User, Mail, Shield, Heart, Store } from 'lucide-react';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 via-pink-50 to-red-50 py-8 sm:py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-linear-to-r from-red-600 to-purple-600 px-6 sm:px-8 py-12 text-white text-center">
            <div className="w-24 h-24 bg-white rounded-full mx-auto mb-4 flex items-center justify-center">
              <User size={48} className="text-red-600" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">{user.name}</h1>
            <p className="text-white/90">{user.email}</p>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile Information</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <User size={24} className="text-gray-600" />
                <div>
                  <p className="text-sm text-gray-500">Full Name</p>
                  <p className="font-semibold text-gray-900">{user.name}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <Mail size={24} className="text-gray-600" />
                <div>
                  <p className="text-sm text-gray-500">Email Address</p>
                  <p className="font-semibold text-gray-900">{user.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <Shield size={24} className="text-gray-600" />
                <div>
                  <p className="text-sm text-gray-500">Account Type</p>
                  <p className="font-semibold text-gray-900 capitalize">{user.role}</p>
                </div>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                to="/favorites"
                className="flex items-center gap-3 p-4 bg-red-50 hover:bg-red-100 rounded-lg transition-colors group"
              >
                <Heart size={24} className="text-red-600 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="font-semibold text-gray-900">My Favorites</p>
                  <p className="text-sm text-gray-600">View saved restaurants</p>
                </div>
              </Link>

              <Link
                to="/my-restaurants"
                className="flex items-center gap-3 p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors group"
              >
                <Store size={24} className="text-purple-600 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="font-semibold text-gray-900">My Restaurants</p>
                  <p className="text-sm text-gray-600">Manage your listings</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
