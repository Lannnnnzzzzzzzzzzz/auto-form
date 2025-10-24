import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { motion } from 'framer-motion';
import { setUser, setAccessToken, getUser } from '../utils/authGuard';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID';

export default function Login() {
  const navigate = useNavigate();
  const user = getUser();

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleSuccess = async (credentialResponse) => {
    try {
      const credential = credentialResponse.credential;
      
      const payload = JSON.parse(
        atob(credential.split('.')[1])
      );

      const userData = {
        email: payload.email,
        name: payload.name,
        picture: payload.picture,
      };

      setUser(userData);
      
      if (credentialResponse.access_token) {
        setAccessToken(credentialResponse.access_token);
      } else {
        setAccessToken(credential);
      }

      navigate('/');
    } catch (error) {
      console.error('Login error:', error);
      alert('Login failed. Please try again.');
    }
  };

  const handleError = () => {
    console.error('Login failed');
    alert('Login failed. Please try again.');
  };

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <div className="min-h-screen bg-gradient-to-br from-lavender-50 via-pearl-50 to-lavender-100 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl shadow-2xl p-12 max-w-md w-full"
        >
          <div className="text-center mb-8">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              className="text-6xl mb-4"
            >
              ✨
            </motion.div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-lavender-600 to-lavender-400 bg-clip-text text-transparent mb-2">
              LNNForm
            </h1>
            <p className="text-gray-600">
              Auto-generate Google Forms with AI
            </p>
          </div>

          <div className="mb-8">
            <div className="bg-lavender-50 rounded-xl p-4 space-y-2 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <span>✓</span>
                <span>Instant form generation</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>✓</span>
                <span>Smart question parsing</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>✓</span>
                <span>Professional & easy to use</span>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <GoogleLogin
              onSuccess={handleSuccess}
              onError={handleError}
              useOneTap
              theme="filled_blue"
              size="large"
              text="continue_with"
              shape="pill"
            />
          </div>

          <p className="text-center text-gray-500 text-xs mt-6">
            By continuing, you agree to our Terms of Service
          </p>
        </motion.div>
      </div>
    </GoogleOAuthProvider>
  );
}
