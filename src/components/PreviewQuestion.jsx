import { motion } from 'framer-motion';

export default function PreviewQuestion({ question, index, onEdit, onDelete }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-gradient-to-br from-white to-lavender-50 rounded-xl p-5 border border-lavender-200 shadow-sm"
    >
      <div className="flex justify-between items-start mb-3">
        <h4 className="font-semibold text-gray-800">
          {index + 1}. {question.question}
        </h4>
        <div className="flex space-x-2">
          {onEdit && (
            <button
              onClick={() => onEdit(index)}
              className="text-lavender-600 hover:text-lavender-700 text-sm"
            >
              ✏️
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(index)}
              className="text-red-500 hover:text-red-600 text-sm"
            >
              🗑️
            </button>
          )}
        </div>
      </div>

      <div className="space-y-2">
        {question.options.map((option, idx) => (
          <div
            key={idx}
            className={`flex items-center space-x-2 p-2 rounded-lg ${
              option.letter === question.correctAnswer
                ? 'bg-green-100 border border-green-300'
                : 'bg-white border border-lavender-100'
            }`}
          >
            <span className="font-semibold text-lavender-600">{option.letter}.</span>
            <span className="text-gray-700">{option.text}</span>
            {option.letter === question.correctAnswer && (
              <span className="ml-auto text-green-600 text-sm">✓ Correct</span>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
