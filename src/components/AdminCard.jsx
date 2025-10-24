import { motion } from 'framer-motion';

export default function AdminCard({ title, children, icon }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-glow"
    >
      <div className="flex items-center space-x-2 mb-4">
        {icon && <span className="text-2xl">{icon}</span>}
        <h3 className="text-xl font-semibold text-white">{title}</h3>
      </div>
      {children}
    </motion.div>
  );
}
