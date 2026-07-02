import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, User, ShoppingCart, Camera, X, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchMode, setSearchMode] = useState<'text' | 'image'>('text');
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  const { cartCount } = useCart();
  const { wishlist } = useWishlist();
  const { isLoggedIn, logout } = useAuth();

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleQuickSearch = (term: string) => {
    setIsSearchOpen(false);
    navigate(`/products?search=${encodeURIComponent(term)}`);
  };

  const categories = [
    { name: "Home", path: "/" },
    { name: "Store", path: "/products" },
    { name: "All Products", path: "/products" }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${isScrolled ? 'shadow-md py-4' : 'py-6'} border-b border-slate-100`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Left: The Logo */}
          <div className="flex-shrink-0 flex items-center w-1/4">
            <Link to="/" className="flex flex-col">
              <span className="text-xl font-bold tracking-widest text-slate-900 uppercase">
                Furniture
              </span>
              <span className="text-xs font-semibold tracking-widest text-slate-500 uppercase mt-0.5">
                Marketplace
              </span>
            </Link>
          </div>

          {/* Center: Navigation */}
          <nav className="hidden md:flex items-center justify-center space-x-10 w-2/4">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to={cat.path}
                className="relative text-sm font-medium text-slate-600 hover:text-[#FF4D3D] transition-colors group"
              >
                {cat.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FF4D3D] transition-all group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* Right: Icons */}
          <div className="flex items-center justify-end space-x-8 w-1/4">
            <button onClick={() => setIsSearchOpen(true)} className="text-slate-600 hover:text-[#FF4D3D] transition-colors">
              <Search className="h-5 w-5 hover:scale-110 transition-transform" strokeWidth={1.5} />
            </button>
            
            {isLoggedIn ? (
              <div className="relative group flex items-center h-full">
                <Link to="/profile" className="flex items-center text-slate-600 hover:text-[#FF4D3D] transition-colors py-2">
                   <User className="h-5 w-5 hover:scale-110 transition-transform" strokeWidth={1.5} />
                </Link>
                <div className="absolute top-full right-0 mt-2 w-48 bg-white shadow-xl rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 z-50 text-slate-800 border border-slate-100 overflow-hidden">
                  <div className="py-2">
                    <Link to="/profile" className="block px-5 py-2.5 text-[14px] hover:bg-[#FFF5F4] hover:text-[#FF4D3D] transition-colors">
                      My Account
                    </Link>
                    <button 
                      onClick={logout}
                      className="block w-full text-left px-5 py-2.5 text-[14px] hover:bg-[#FFF5F4] hover:text-[#FF4D3D] transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <Link to="/login" className="text-slate-600 hover:text-[#FF4D3D] transition-colors">
                <User className="h-5 w-5 hover:scale-110 transition-transform" strokeWidth={1.5} />
              </Link>
            )}
            
            <Link to="/wishlist" className="relative text-slate-600 hover:text-[#FF4D3D] transition-colors">
              <Heart className="h-5 w-5 hover:scale-110 transition-transform" strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#FF4D3D] text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center shadow-sm animate-in zoom-in">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link to="/cart" className="relative text-slate-600 hover:text-[#FF4D3D] transition-colors">
              <ShoppingCart className="h-5 w-5 hover:scale-110 transition-transform" strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#FF4D3D] text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center shadow-sm animate-in zoom-in">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

        </div>
      </div>

      {/* --- THE SEARCH OVERLAY --- */}
      {isSearchOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-2xl z-50 border-t border-slate-100 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="relative max-w-7xl mx-auto px-4 py-8">
            
            {/* Close Button */}
            <button 
              onClick={() => { setIsSearchOpen(false); setSearchMode('text'); }} 
              className="absolute right-4 top-4 p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <X className="h-6 w-6 text-slate-400 hover:text-slate-900" />
            </button>

            {/* Mode Switcher Logic */}
            {searchMode === 'text' ? (
              <div className="space-y-6">
                <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input 
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for furniture..."
                    autoFocus
                    className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none text-lg text-slate-900 placeholder:text-slate-400 transition-all shadow-sm"
                  />
                  <button 
                    type="button"
                    onClick={() => setSearchMode('image')}
                    title="Search by image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 hover:bg-slate-200 rounded-full transition-colors group"
                  >
                    <Camera className="h-5 w-5 text-slate-400 group-hover:text-slate-900" />
                  </button>
                </form>

                <div className="flex flex-col items-center">
                  <p className="text-sm font-semibold text-slate-400 mb-4">Top searches</p>
                  <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
                    {['Sofa', 'Almirah', 'Bed', 'Wardrobe', 'Chair'].map((item) => (
                      <button 
                        key={item} 
                        onClick={() => handleQuickSearch(item)}
                        className="flex items-center text-slate-600 hover:text-slate-900 text-sm transition-colors"
                      >
                        <Search className="h-3 w-3 mr-2 text-slate-400" />
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-10 text-center animate-in fade-in zoom-in-95 duration-200">
                <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center mb-6">
                  <Camera className="h-10 w-10 text-slate-400" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Search using an image</h2>
                
                <button className="mt-6 bg-slate-900 text-white px-8 py-3 rounded-md font-semibold shadow-lg hover:bg-black transition-all">
                  Upload an image to search
                </button>

                <div className="mt-10 max-w-md border-t border-slate-100 pt-6">
                  <p className="text-sm text-slate-500 italic">
                    "Saw a product you liked somewhere? Upload an image and get similar looking products."
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
