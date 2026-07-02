import { Link } from 'react-router-dom';
import { Heart, Trash2, ShoppingCart, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { getProductImage } from '../utils';

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleRemove = (id: string) => {
    removeFromWishlist(id);
  };

  const handleMoveToCart = (item: any) => {
    addToCart(item);
    removeFromWishlist(item._id);
  };

  if (wishlist.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 bg-slate-50">
        <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mb-6">
          <Heart className="h-10 w-10 text-red-400" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Your wishlist is empty</h2>
        <p className="text-slate-500 mb-8 text-center max-w-md">
          Looks like you haven't saved any items yet. Start exploring our collection to find your perfect pieces.
        </p>
        <Link to="/products">
          <Button variant="primary" className="flex items-center">
            Start Shopping
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Saved Items</h1>
          <p className="text-slate-500 mt-2">
            You have {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} in your wishlist
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlist.map((item) => (
            <div 
              key={item._id} 
              className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow group flex flex-col"
            >
              <div className="relative aspect-square overflow-hidden bg-slate-100">
                <img 
                  src={getProductImage(item)} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Quick actions overlay */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => handleRemove(item._id)}
                    className="p-2 bg-white rounded-full shadow-md text-slate-400 hover:text-red-500 transition-colors"
                    title="Remove from wishlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {item.stock === 0 && (
                  <div className="absolute top-3 left-3 bg-slate-900 text-white text-xs font-semibold px-2 py-1 rounded">
                    Out of Stock
                  </div>
                )}
              </div>
              
              <div className="p-5 flex flex-col flex-grow">
                <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">
                  {item.category}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 truncate">
                  {item.name}
                </h3>
                <div className="text-xl font-bold text-slate-900 mb-6">
                  ₹{item.price.toLocaleString('en-IN')}
                </div>
                
                <div className="mt-auto">
                  <button
                    onClick={() => handleMoveToCart(item)}
                    disabled={item.stock === 0}
                    className={`w-full flex items-center justify-center py-2.5 px-4 rounded-lg font-semibold transition-colors ${
                      item.stock !== 0
                        ? 'bg-blue-600 text-white hover:bg-blue-700' 
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    {item.stock !== 0 ? 'Move to Cart' : 'Out of Stock'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
