import { Link } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { cartCount } = useCart();

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* 1. Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-xl font-bold tracking-tight text-slate-900">
              MODERN<span className="text-blue-600">HOME</span>
            </Link>
          </div>

          {/* 2. Search Bar (Minimalist style) */}
          <div className="hidden md:flex flex-1 justify-center px-8">
            <div className="relative w-full max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-md leading-5 bg-slate-50 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all"
                placeholder="Search furniture..."
              />
            </div>
          </div>

          {/* 3. Icons (User & Cart) */}
          <div className="flex items-center space-x-5">
            <Link to="/login" className="text-slate-600 hover:text-blue-600 transition-colors">
              <User className="h-6 w-6" />
            </Link>
            
            <Link to="/cart" className="text-slate-600 hover:text-blue-600 transition-colors relative">
              <ShoppingCart className="h-6 w-6" />
              {/* Cart Badge */}
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Menu className="h-6 w-6 text-slate-600" />
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;