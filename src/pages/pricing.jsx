import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import PricingCard from '../components/PricingCard';
import { upgradeToPremium } from '../utils/delayManager';
import { getUser } from '../utils/authGuard';

export default function Pricing() {
  const navigate = useNavigate();
  const user = getUser();

  const plans = [
    {
      name: 'StarterPack',
      price: 0,
      features: [
        'Penggunaan pertama gratis',
        'Delay 5 menit per penggunaan',
        'Unlimited questions',
        'Basic support',
      ],
      highlighted: false,
    },
    {
      name: 'Premium',
      price: 12000,
      features: [
        'No delay!',
        'Unlimited usage',
        'Unlimited questions',
        'Priority support',
        'Advanced features',
      ],
      highlighted: true,
    },
    {
      name: 'Premium+',
      price: 22000,
      features: [
        'Everything in Premium',
        'API access',
        'Custom branding',
        'Dedicated support',
        'Early access to new features',
      ],
      highlighted: false,
    },
  ];

  const handleUpgrade = async (plan) => {
    if (plan.price > 0 && user) {
      try {
        await fetch(`/api/delay?email=${encodeURIComponent(user.email)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: user.email, action: 'upgrade' }),
        });
        upgradeToPremium();
        alert('🎉 Upgrade berhasil! Sekarang Anda bisa menggunakan LNNForm tanpa delay!');
        navigate('/');
      } catch (error) {
        console.error('Error upgrading:', error);
        alert('❌ Gagal melakukan upgrade. Silakan coba lagi.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-lavender-50 via-pearl-50 to-lavender-100">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold bg-gradient-to-r from-lavender-600 to-lavender-400 bg-clip-text text-transparent mb-4">
            💎 Choose Your Plan
          </h1>
          <p className="text-gray-600 text-lg">
            Upgrade to PRO for unlimited access without delays
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, index) => (
            <PricingCard
              key={index}
              {...plan}
              onSelect={() => handleUpgrade(plan)}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-gray-500 text-sm"
        >
          <p>💳 Secure payment processing</p>
          <p className="mt-2">📧 Questions? Contact us at support@lnnform.com</p>
        </motion.div>
      </div>
    </div>
  );
}
