import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { Lock, Mail, User, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('customer');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await api.post('/auth/register', { name, email, password, role });
      
      const { token, user } = response.data;
      login(token, user);
      
      navigate('/');
      
    } catch (err: any) {
      setError(err.response?.data?.message || "Signup failed. Please try again.");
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
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2000&auto=format&fit=crop" 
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
                Create your<br/>perfect home.
              </h1>
              <p className="text-slate-300 text-sm md:text-base max-w-sm">
                Join our community to save your favorite designs, get personalized recommendations, and track your orders.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-slate-900">Create Account</h2>
            <p className="text-slate-500 mt-2 text-sm">Please fill in your details to sign up.</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-6">
            {/* Name Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  required
                  className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FF4D3D] focus:border-[#FF4D3D] sm:text-sm transition-all"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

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

            {/* Role Field */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Account Type</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="radio" 
                    name="role" 
                    value="customer" 
                    checked={role === 'customer'} 
                    onChange={() => setRole('customer')}
                    className="text-[#FF4D3D] focus:ring-[#FF4D3D]"
                  />
                  <span className="text-sm text-slate-700">Customer</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="radio" 
                    name="role" 
                    value="seller" 
                    checked={role === 'seller'} 
                    onChange={() => setRole('seller')}
                    className="text-[#FF4D3D] focus:ring-[#FF4D3D]"
                  />
                  <span className="text-sm text-slate-700">Seller / Dealer</span>
                </label>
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
              {loading ? "Signing up..." : (
                <>
                  Sign Up
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-slate-600">
              Already have an account?{' '}
              <Link to="/login" className="font-bold text-[#FF4D3D] hover:text-[#e6433e] transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
