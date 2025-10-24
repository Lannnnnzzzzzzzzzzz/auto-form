import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/index';
import Preview from './pages/preview';
import Pricing from './pages/pricing';
import Login from './pages/login';
import History from './pages/history';
import AdminLogin from './pages/admin/login';
import AdminDashboard from './pages/admin/dashboard';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-lavender-50 via-pearl-50 to-lavender-100">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route
            path="/*"
            element={
              <>
                <Navbar />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/preview" element={<Preview />} />
                  <Route path="/pricing" element={<Pricing />} />
                  <Route path="/history" element={<History />} />
                </Routes>
              </>
            }
          />
        </Routes>
      </div>

      <footer className="bg-white/80 backdrop-blur-md border-t border-lavender-200 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-600">
            © 2025 <span className="font-semibold text-lavender-600">lnnzphry</span> — All Rights Reserved
          </p>
        </div>
      </footer>
    </Router>
  );
}

export default App;
