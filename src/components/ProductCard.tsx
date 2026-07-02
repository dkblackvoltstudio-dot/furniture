import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { getProductImage } from '../utils';
import { motion } from 'framer-motion';

interface ProductProps {
  product: {
    _id: string;
    name: string;
    price: number;
    image?: string;
    category: string;
  };
}

const ProductCard = ({ product }: ProductProps) => {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product._id);

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to the product page
    toggleWishlist(product as any);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.4 }}
      className="group relative bg-white overflow-hidden"
    >
      <Link to={`/product/${product._id}`} className="block">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8F6F4] rounded-t-xl transition-all duration-300">
          <img
            src={getProductImage(product)}
            alt={product.name}
            className="h-full w-full object-cover object-center mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
          />
          
          {/* Bottom Right Wishlist Button */}
          <button 
            onClick={handleToggleWishlist}
            className="absolute bottom-4 right-4 bg-white p-2.5 rounded-full shadow-md hover:scale-110 hover:bg-red-50 transition-all duration-200"
          >
            <Heart 
              className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-slate-400 hover:text-red-500'}`} 
            />
          </button>
        </div>

        <div className="pt-4 flex justify-between items-start gap-4 px-1">
          <h3 className="text-[15px] font-medium text-slate-800 leading-snug line-clamp-2 group-hover:text-[#FF4D3D] transition-colors">
            {product.name}
          </h3>
          <p className="text-[16px] font-bold text-slate-900 whitespace-nowrap">
            ₹{product.price.toLocaleString('en-IN')}
          </p>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
