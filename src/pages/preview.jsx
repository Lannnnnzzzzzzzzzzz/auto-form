import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PreviewQuestion from '../components/PreviewQuestion';

export default function Preview() {
  const location = useLocation();
  const navigate = useNavigate();
  const { questions, editUrl, responseUrl } = location.state || {};

  if (!questions) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-lavender-50 via-pearl-50 to-lavender-100">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-lavender-600 to-lavender-400 bg-clip-text text-transparent mb-4">
            ✅ Form Generated Successfully!
          </h1>
          <p className="text-gray-600">
            Your Google Form has been created with {questions.length} questions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <motion.a
            href={editUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-r from-lavender-600 to-lavender-500 text-white px-6 py-4 rounded-xl text-center font-semibold shadow-lg hover:shadow-glow transition"
          >
            ✏️ Edit Form
          </motion.a>
          <motion.a
            href={responseUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-r from-green-600 to-green-500 text-white px-6 py-4 rounded-xl text-center font-semibold shadow-lg hover:shadow-glow transition"
          >
            📝 Fill Form
          </motion.a>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Preview Questions:</h2>
          {questions.map((question, index) => (
            <PreviewQuestion key={index} question={question} index={index} />
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/')}
          className="w-full mt-8 py-4 bg-lavender-100 text-lavender-700 rounded-xl font-semibold hover:bg-lavender-200 transition"
        >
          🏠 Back to Home
        </motion.button>
      </div>
    </div>
  );
}
