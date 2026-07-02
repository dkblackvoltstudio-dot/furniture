import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { Lock, Mail, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // 1. The Handshake: Sending the data to the Backend
      // We send the email and password to our /api/auth/login route
      const response = await api.post('/auth/login', { email, password });

      // 2. The Key: The backend sends back a 'token'
      const { token, user } = response.data;

      // 3. The Memory: Save the token in localStorage and context
      // This is like the browser keeping the "VIP Wristband" in its pocket
      login(token, user);

      // 4. Success! Redirect the user to the Home page
      navigate('/'); 
      
    } catch (err: any) {
      // If the password is wrong or user doesn't exist, the backend sends an error
      setError(err.response?.data?.message || "Login failed. Check your email/password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col flex-grow justify-center px-4 py-12 bg-slate-50 min-h-[calc(100vh-300px)]">
      <div className="max-w-4xl w-full m-auto bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row border border-slate-100">
        
        {/* Left Side: Image & Brand */}
        <div className="w-full md:w-1/2 relative min-h-[300px] md:min-h-full">
          <div className="absolute inset-0 bg-slate-900">
            <img 
              src="https://images.unsplash.com/photo-1618220179428-22790b46a011?q=80&w=2000&auto=format&fit=crop" 
              alt="Premium Interior" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay"
            />
          </div>
          <div className="relative z-10 p-10 h-full flex flex-col justify-between text-white">
            <div>
              <span className="text-3xl font-extrabold tracking-tighter text-[#FF4D3D] leading-none">
                Furniture
              </span>
              <span className="text-[10px] italic text-slate-300 block uppercase tracking-widest mt-1">
                Marketplace
              </span>
            </div>
            <div className="mt-12 md:mt-0">
              <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
                Elevate your<br/>living space.
              </h1>
              <p className="text-slate-300 text-sm md:text-base max-w-sm">
                Sign in to access your saved items, track orders, and discover premium furniture curated just for you.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-slate-900">Welcome Back</h2>
            <p className="text-slate-500 mt-2 text-sm">Please enter your details to sign in to your account.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="email"
                  required
                  className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FF4D3D] focus:border-[#FF4D3D] sm:text-sm transition-all"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="password"
                  required
                  className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FF4D3D] focus:border-[#FF4D3D] sm:text-sm transition-all"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="mt-2 flex justify-end">
                <a href="#" className="text-xs font-semibold text-[#FF4D3D] hover:text-[#e6433e] transition-colors">
                  Forgot password?
                </a>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 rounded-md bg-red-50 border border-red-100 text-red-600 text-sm font-medium">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center py-3 px-4 rounded-lg shadow-md text-sm font-bold text-white bg-[#FF4D3D] hover:bg-[#e6433e] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#FF4D3D] disabled:bg-slate-300 disabled:cursor-not-allowed transition-all group"
            >
              {loading ? "Signing in..." : (
                <>
                  Sign In
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-slate-600">
              Don't have an account?{' '}
              <Link to="/signup" className="font-bold text-[#FF4D3D] hover:text-[#e6433e] transition-colors">
                Sign up now
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
