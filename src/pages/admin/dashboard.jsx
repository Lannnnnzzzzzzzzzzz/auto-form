import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import AdminCard from '../../components/AdminCard';
import { isAdminAuthenticated, getAdminToken, clearAdminToken } from '../../utils/authGuard';
import { getDashboard, updatePricing } from '../../utils/apiClient';

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [pricing, setPricing] = useState({
    starter: { name: 'StarterPack', price: 0 },
    premium: { name: 'Premium', price: 12000 },
    premiumPlus: { name: 'Premium+', price: 22000 },
  });
  const [editing, setEditing] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAdminAuthenticated()) {
      navigate('/admin/login');
      return;
    }

    loadDashboard();
  }, [navigate]);

  const loadDashboard = async () => {
    try {
      const token = getAdminToken();
      const data = await getDashboard(token);
      setUsers(data.users || []);
      setPricing(data.pricing || pricing);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    }
  };

  const handlePriceUpdate = async (tier, newPrice) => {
    try {
      const token = getAdminToken();
      await updatePricing(token, tier, newPrice);
      setPricing((prev) => ({
        ...prev,
        [tier]: { ...prev[tier], price: newPrice },
      }));
      setEditing(null);
      alert('✅ Pricing updated successfully!');
    } catch (error) {
      console.error('Error updating pricing:', error);
      alert('❌ Failed to update pricing');
    }
  };

  const handleLogout = () => {
    clearAdminToken();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-lavender-900 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl font-bold text-white mb-2">
              🎛️ Admin Dashboard
            </h1>
            <p className="text-gray-300">LNNForm Admin Console</p>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="px-6 py-2 bg-red-500/20 border border-red-500/50 text-red-200 rounded-xl hover:bg-red-500/30 transition"
          >
            Logout
          </motion.button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <AdminCard title="💎 Pricing Management" icon="💰">
            <div className="space-y-4">
              {Object.entries(pricing).map(([tier, data]) => (
                <div
                  key={tier}
                  className="bg-white/5 rounded-xl p-4 border border-white/10"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="text-white font-semibold">{data.name}</h4>
                      {editing === tier ? (
                        <input
                          type="number"
                          defaultValue={data.price}
                          onBlur={(e) => handlePriceUpdate(tier, parseInt(e.target.value))}
                          className="mt-2 px-3 py-1 bg-white/10 border border-white/20 rounded-lg text-white w-32"
                          autoFocus
                        />
                      ) : (
                        <p className="text-lavender-300 text-lg font-bold">
                          Rp{data.price.toLocaleString('id-ID')}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => setEditing(editing === tier ? null : tier)}
                      className="text-lavender-400 hover:text-lavender-300 transition"
                    >
                      ✏️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </AdminCard>

          <AdminCard title="👥 User Statistics" icon="📊">
            <div className="space-y-4">
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="text-center">
                  <p className="text-3xl font-bold text-white mb-2">
                    {users.length}
                  </p>
                  <p className="text-gray-300">Total Users</p>
                </div>
              </div>

              {users.length === 0 ? (
                <div className="text-center text-gray-400 py-8">
                  <p>No users yet</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {users.map((user, index) => (
                    <div
                      key={index}
                      className="bg-white/5 rounded-lg p-3 border border-white/10"
                    >
                      <p className="text-white font-medium">{user.name}</p>
                      <p className="text-gray-400 text-sm">{user.email}</p>
                      <p className="text-lavender-300 text-sm">
                        Usage: {user.usageCount || 0}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </AdminCard>
        </div>

        <AdminCard title="ℹ️ System Info" icon="🔧">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-lavender-300">99.9%</p>
              <p className="text-gray-400 text-sm">Uptime</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-lavender-300">24/7</p>
              <p className="text-gray-400 text-sm">Support</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-lavender-300">v1.0.0</p>
              <p className="text-gray-400 text-sm">Version</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-lavender-300">Active</p>
              <p className="text-gray-400 text-sm">Status</p>
            </div>
          </div>
        </AdminCard>
      </div>
    </div>
  );
}
