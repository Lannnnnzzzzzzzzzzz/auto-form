import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import InputCard from '../components/InputCard';
import CountdownTimer from '../components/CountdownTimer';
import LoadingAnim from '../components/LoadingAnim';
import { parseQuestions } from '../utils/parseQuestions';
import { getDelayInfo, incrementUsage } from '../utils/delayManager';
import { getUser, getAccessToken } from '../utils/authGuard';
import { createForm } from '../utils/apiClient';

export default function Home() {
  const [textInput, setTextInput] = useState('');
  const [file, setFile] = useState(null);
  const [formLink, setFormLink] = useState('');
  const [format, setFormat] = useState('ABCD');
  const [loading, setLoading] = useState(false);
  const [delayInfo, setDelayInfo] = useState(null);
  const [notification, setNotification] = useState(null);
  const navigate = useNavigate();
  const user = getUser();
  const accessToken = getAccessToken();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    checkDelay();
  }, [user, navigate]);

  const checkDelay = async () => {
    try {
      const response = await fetch(`/api/delay?email=${encodeURIComponent(user.email)}`);
      const data = await response.json();
      setDelayInfo({
        canUse: data.canUse,
        waitSeconds: data.waitTime,
        isPremium: data.isPremium,
        usageCount: data.usageCount,
      });
    } catch (error) {
      console.error('Error checking delay:', error);
      const info = getDelayInfo();
      setDelayInfo(info);
    }
  };

  const handleFileUpload = (e) => {
    const uploadedFile = e.target.files[0];
    if (uploadedFile && uploadedFile.type === 'text/plain') {
      const reader = new FileReader();
      reader.onload = (event) => {
        setTextInput(event.target.result);
      };
      reader.readAsText(uploadedFile);
      setFile(uploadedFile);
    }
  };

  const extractFormId = (url) => {
    const match = url.match(/\/forms\/d\/([a-zA-Z0-9_-]+)/);
    return match ? match[1] : null;
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleGenerate = async () => {
    if (!delayInfo?.canUse) {
      showNotification('⏰ Please wait for the countdown to finish!', 'error');
      return;
    }

    if (!textInput.trim()) {
      showNotification('📝 Please enter questions or upload a file!', 'error');
      return;
    }

    if (!formLink.trim()) {
      showNotification('🔗 Please enter Google Form link!', 'error');
      return;
    }

    const formId = extractFormId(formLink);
    if (!formId) {
      showNotification('❌ Invalid Google Form link!', 'error');
      return;
    }

    try {
      setLoading(true);
      const questions = parseQuestions(textInput, format);

      if (questions.length === 0) {
        showNotification('⚠️ No valid questions found!', 'error');
        setLoading(false);
        return;
      }

      const result = await createForm(accessToken, formId, questions);

      try {
        await fetch(`/api/delay?email=${encodeURIComponent(user.email)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: user.email, action: 'increment' }),
        });
      } catch (error) {
        console.error('Error incrementing usage:', error);
      }
      
      await checkDelay();

      localStorage.setItem('lastGeneratedForm', JSON.stringify({
        editUrl: result.editUrl,
        responseUrl: result.responseUrl,
        date: new Date().toISOString(),
      }));

      showNotification('✅ Form generated successfully!', 'success');

      setTimeout(() => {
        navigate('/preview', {
          state: {
            questions,
            editUrl: result.editUrl,
            responseUrl: result.responseUrl,
          },
        });
      }, 1000);
    } catch (error) {
      console.error('Error:', error);
      showNotification('❌ ' + error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-lavender-50 via-pearl-50 to-lavender-100">
      {loading && <LoadingAnim message="Generating your form..." />}

      {notification && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className={`fixed top-20 right-4 z-50 px-6 py-3 rounded-xl shadow-lg ${
            notification.type === 'success'
              ? 'bg-green-500 text-white'
              : 'bg-red-500 text-white'
          }`}
        >
          {notification.message}
        </motion.div>
      )}

      <div className="max-w-5xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold bg-gradient-to-r from-lavender-600 to-lavender-400 bg-clip-text text-transparent mb-4">
            ✨ LNNForm AI Generator
          </h1>
          <p className="text-gray-600 text-lg">
            Automatically create Google Forms from your questions
          </p>
        </motion.div>

        {delayInfo && !delayInfo.canUse && (
          <div className="mb-8">
            <CountdownTimer
              initialSeconds={delayInfo.waitSeconds}
              onComplete={checkDelay}
            />
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 mb-8">
          <InputCard title="Input Soal" icon="📝">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload File .txt atau ketik manual:
                </label>
                <input
                  type="file"
                  accept=".txt"
                  onChange={handleFileUpload}
                  className="w-full px-4 py-2 border border-lavender-200 rounded-xl focus:ring-2 focus:ring-lavender-500 focus:border-transparent"
                />
              </div>

              <textarea
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="1. Ibukota Indonesia adalah...&#10;A. Bandung&#10;B. Jakarta&#10;C. Surabaya&#10;D. Medan&#10;Jawaban: B"
                className="w-full h-64 px-4 py-3 border border-lavender-200 rounded-xl focus:ring-2 focus:ring-lavender-500 focus:border-transparent resize-none"
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Format Opsi:
                </label>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  className="w-full px-4 py-2 border border-lavender-200 rounded-xl focus:ring-2 focus:ring-lavender-500 focus:border-transparent"
                >
                  <option value="ABCD">ABCD (huruf besar)</option>
                  <option value="abcd">abcd (huruf kecil)</option>
                </select>
              </div>
            </div>
          </InputCard>

          <InputCard title="Link Google Form" icon="🔗">
            <input
              type="text"
              value={formLink}
              onChange={(e) => setFormLink(e.target.value)}
              placeholder="https://docs.google.com/forms/d/FORM_ID/edit"
              className="w-full px-4 py-3 border border-lavender-200 rounded-xl focus:ring-2 focus:ring-lavender-500 focus:border-transparent"
            />
            <p className="text-sm text-gray-500 mt-2">
              💡 Paste link edit form kosong dari Google Forms
            </p>
          </InputCard>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleGenerate}
          disabled={!delayInfo?.canUse || loading}
          className={`w-full py-4 rounded-xl font-semibold text-lg shadow-lg transition ${
            delayInfo?.canUse && !loading
              ? 'bg-gradient-to-r from-lavender-600 to-lavender-500 text-white hover:shadow-glow'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {loading ? '⏳ Generating...' : '✨ Generate Form'}
        </motion.button>
      </div>
    </div>
  );
}
