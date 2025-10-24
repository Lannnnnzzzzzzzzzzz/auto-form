import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { getUser } from '../utils/authGuard';

export default function History() {
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();
  const user = getUser();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const lastForm = localStorage.getItem('lastGeneratedForm');
    if (lastForm) {
      try {
        const form = JSON.parse(lastForm);
        setHistory([form]);
      } catch (error) {
        console.error('Error parsing history:', error);
      }
    }
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-lavender-50 via-pearl-50 to-lavender-100">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-lavender-600 to-lavender-400 bg-clip-text text-transparent mb-4">
            📜 History
          </h1>
          <p className="text-gray-600">
            Your recently generated forms
          </p>
        </motion.div>

        {history.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-2xl shadow-soft p-12 text-center"
          >
            <div className="text-6xl mb-4">📭</div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              No History Yet
            </h2>
            <p className="text-gray-600 mb-6">
              Start creating forms to see them here
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-gradient-to-r from-lavender-600 to-lavender-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-glow transition"
            >
              Create Your First Form
            </motion.button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {history.map((form, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-soft p-6 border border-lavender-100"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      📝 Generated Form
                    </h3>
                    <p className="text-sm text-gray-500">
                      Created: {new Date(form.date).toLocaleString('id-ID')}
                    </p>
                  </div>
                  <div className="flex space-x-3">
                    <a
                      href={form.editUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-lavender-100 text-lavender-700 rounded-lg hover:bg-lavender-200 transition"
                    >
                      ✏️ Edit
                    </a>
                    <a
                      href={form.responseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition"
                    >
                      📝 Fill
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
