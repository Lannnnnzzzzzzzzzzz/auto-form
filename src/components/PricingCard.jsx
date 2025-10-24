import { motion } from 'framer-motion';

export default function PricingCard({ name, price, features, highlighted, onSelect }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -10 }}
      transition={{ duration: 0.3 }}
      className={`relative rounded-2xl p-8 border-2 ${
        highlighted
          ? 'border-lavender-500 bg-gradient-to-br from-lavender-50 to-white shadow-glow'
          : 'border-lavender-200 bg-white shadow-soft'
      }`}
    >
      {highlighted && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-gradient-to-r from-lavender-600 to-lavender-400 text-white px-4 py-1 rounded-full text-sm font-semibold">
            ⭐ Most Popular
          </span>
        </div>
      )}

      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{name}</h3>
        <div className="flex items-baseline justify-center">
          <span className="text-4xl font-bold bg-gradient-to-r from-lavender-600 to-lavender-400 bg-clip-text text-transparent">
            Rp{price.toLocaleString('id-ID')}
          </span>
          {price > 0 && <span className="text-gray-500 ml-2">/bulan</span>}
        </div>
      </div>

      <ul className="space-y-3 mb-8">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start">
            <span className="text-lavender-500 mr-2">✓</span>
            <span className="text-gray-600">{feature}</span>
          </li>
        ))}
      </ul>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onSelect}
        className={`w-full py-3 rounded-xl font-semibold transition ${
          highlighted
            ? 'bg-gradient-to-r from-lavender-600 to-lavender-500 text-white shadow-lg hover:shadow-glow'
            : 'bg-lavender-100 text-lavender-700 hover:bg-lavender-200'
        }`}
      >
        {price === 0 ? 'Current Plan' : 'Upgrade Sekarang'}
      </motion.button>
    </motion.div>
  );
}
