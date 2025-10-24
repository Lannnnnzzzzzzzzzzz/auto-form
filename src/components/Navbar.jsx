import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getUser, clearUser, clearAccessToken } from '../utils/authGuard';

export default function Navbar() {
  const user = getUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    clearUser();
    clearAccessToken();
    navigate('/login');
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-white/80 backdrop-blur-md border-b border-lavender-200 sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold bg-gradient-to-r from-lavender-600 to-lavender-400 bg-clip-text text-transparent"
            >
              ✨ LNNForm
            </motion.div>
          </Link>

          <div className="flex items-center space-x-6">
            {user ? (
              <>
                <Link to="/" className="text-gray-700 hover:text-lavender-600 transition">
                  Home
                </Link>
                <Link to="/history" className="text-gray-700 hover:text-lavender-600 transition">
                  History
                </Link>
                <Link to="/pricing" className="text-gray-700 hover:text-lavender-600 transition">
                  Pricing
                </Link>
                <div className="flex items-center space-x-3">
                  <img
                    src={user.picture}
                    alt={user.name}
                    className="w-8 h-8 rounded-full border-2 border-lavender-300"
                  />
                  <span className="text-sm font-medium text-gray-700">{user.name}</span>
                  <button
                    onClick={handleLogout}
                    className="text-sm text-gray-500 hover:text-lavender-600 transition"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <Link
                to="/login"
                className="px-4 py-2 bg-lavender-600 text-white rounded-xl hover:bg-lavender-700 transition"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
