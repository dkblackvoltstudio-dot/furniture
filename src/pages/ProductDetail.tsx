import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Heart, Minus, Plus, Truck, RefreshCcw, ShieldCheck, ShoppingCart } from 'lucide-react';
import api from '../api/axios';
import { useCart } from '../context/CartContext';
import { getProductImage } from '../utils';
import ProductCard from '../components/ProductCard';
import { useWishlist } from '../context/WishlistContext';
import { ProductDetailSkeleton } from '../components/ProductDetailSkeleton';
import { mockProducts } from '../data/mockProducts';

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  stock: number;
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
  // Adding fields that might be missing from backend but needed for UI
  images?: string[];
  material?: string;
}

const SIMILAR_PRODUCTS = [
  {
    _id: '2',
    name: 'Modern Accent Chair',
    price: 15000,
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=400',
    category: 'Living Room',
  },
  {
    _id: '3',
    name: 'Minimalist Coffee Table',
    price: 12500,
    image: 'https://i.pinimg.com/1200x/b6/39/3a/b6393aabc6de371034471e4074e1c1be.jpg',
    category: 'Living Room',
  },
  {
    _id: '4',
    name: 'Nordic Floor Lamp',
    price: 8500,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=400',
    category: 'Lighting',
  },
  {
    _id: '5',
    name: 'Wool Blend Rug',
    price: 18000,
    image: 'https://i.pinimg.com/736x/ea/9b/c8/ea9bc8509fb643bd4505f28412b67398.jpg',
    category: 'Decor',
  }
];

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // UI State
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  
  const isWishlisted = product ? isInWishlist(product._id) : false;

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        if (id && id.startsWith('mock')) {
          const mockProduct = mockProducts.find(p => p._id === id);
          if (mockProduct) {
            setProduct(mockProduct as Product);
            setLoading(false);
            return;
          }
        }
        
        // Check SIMILAR_PRODUCTS
        const similarProduct = SIMILAR_PRODUCTS.find(p => p._id === id);
        if (similarProduct) {
          setProduct({
            ...similarProduct,
            description: `This is a beautiful ${similarProduct.name} perfect for your home.`,
            stock: 10,
            dimensions: { length: 30, width: 30, height: 30 },
            material: 'Premium Material'
          } as Product);
          setLoading(false);
          return;
        }

        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
        setLoading(false);
      } catch (err: any) {
        setError(err.message || "Product not found");
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  if (loading) return <ProductDetailSkeleton />;

  if (error || !product) return (
    <div className="flex h-[70vh] flex-col items-center justify-center text-center bg-slate-50">
      <h2 className="text-2xl font-bold text-slate-900">{error || "Product not found"}</h2>
      <Link to="/" className="mt-4 text-blue-600 hover:underline font-medium">Back to Home</Link>
    </div>
  );

  // Fallback for gallery if backend doesn't provide multiple images
  const mainImage = getProductImage(product);
  const galleryImages = product.images || [
    mainImage,
    'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1540574163026-643ea20d0434?auto=format&fit=crop&q=80&w=800',
  ];

  const handleDecreaseQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncreaseQuantity = () => {
    if (quantity < product.stock) setQuantity(quantity + 1);
  };

  const handleToggleWishlist = () => {
    if (product) {
      toggleWishlist(product);
    }
  };

  const handleAddToCart = () => {
    // We would pass quantity here if context supported it
    addToCart(product);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. Breadcrumb */}
        <nav className="flex text-sm text-slate-500 mb-8" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <Link to="/" className="hover:text-slate-900 transition-colors">Home</Link>
            </li>
            <li>
              <div className="flex items-center">
                <ChevronRight className="w-4 h-4 mx-1" />
                <Link to="/products" className="hover:text-slate-900 transition-colors">{product.category}</Link>
              </div>
            </li>
            <li aria-current="page">
              <div className="flex items-center">
                <ChevronRight className="w-4 h-4 mx-1" />
                <span className="text-slate-900 font-medium">{product.name}</span>
              </div>
            </li>
          </ol>
        </nav>

        {/* 2. Top Half: Gallery & Decision Panel */}
        <div className="flex flex-col lg:flex-row gap-12 mb-20">
          
          {/* Left: Gallery */}
          <div className="w-full lg:w-3/5 flex flex-col md:flex-row-reverse gap-4">
            
            {/* Main Image with Hover Zoom */}
            <div className="w-full md:w-4/5 aspect-[4/3] md:aspect-[4/5] overflow-hidden rounded-xl bg-slate-100 relative group cursor-crosshair">
              <img 
                src={galleryImages[activeImageIndex]} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-125"
              />
            </div>

            {/* Thumbnail Strip */}
            <div className="w-full md:w-1/5 flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto no-scrollbar pb-2 md:pb-0">
              {galleryImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImageIndex(index)}
                  className={`flex-shrink-0 w-20 h-20 md:w-full md:h-28 rounded-lg overflow-hidden border-2 transition-all ${
                    activeImageIndex === index ? 'border-slate-900 shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover bg-slate-100" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Decision Panel */}
          <div className="w-full lg:w-2/5 flex flex-col">
            <div className="mb-6">
              <span className="text-sm font-semibold tracking-wider text-slate-500 uppercase">{product.category}</span>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-4 leading-tight">{product.name}</h1>
              <div className="text-2xl font-bold text-slate-900">₹{product.price.toLocaleString('en-IN')}</div>
            </div>

            <div className="mb-8">
              <p className="text-slate-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Action Block */}
            <div className="mb-8 border-y border-slate-200 py-8 space-y-6">
              
              <div className="flex items-center space-x-4">
                <span className="text-slate-900 font-medium">Quantity</span>
                <div className="flex items-center border border-slate-300 rounded-lg bg-white">
                  <button 
                    onClick={handleDecreaseQuantity} 
                    className="p-3 text-slate-500 hover:text-slate-900 transition-colors disabled:opacity-50" 
                    disabled={quantity <= 1 || product.stock === 0}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-medium text-slate-900">{quantity}</span>
                  <button 
                    onClick={handleIncreaseQuantity} 
                    className="p-3 text-slate-500 hover:text-slate-900 transition-colors disabled:opacity-50"
                    disabled={quantity >= product.stock}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                {product.stock > 0 && product.stock <= 5 && (
                  <span className="text-sm text-red-500 font-medium">Only {product.stock} left!</span>
                )}
                {product.stock === 0 && (
                  <span className="text-sm text-red-500 font-medium">Out of Stock</span>
                )}
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className={`flex-1 h-14 flex items-center justify-center rounded-lg text-lg font-bold transition-all ${
                    product.stock > 0
                      ? 'bg-[#FF4D3D] text-white hover:bg-[#e64332] shadow-lg hover:shadow-xl active:scale-95'
                      : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  {product.stock > 0 ? 'Add to Cart' : 'Sold Out'}
                </button>
                <button 
                  onClick={handleToggleWishlist}
                  className={`flex items-center justify-center w-14 h-14 rounded-lg border-2 transition-all ${
                    isWishlisted 
                      ? 'border-red-500 bg-red-50 text-red-500' 
                      : 'border-slate-300 bg-white text-slate-400 hover:border-slate-400 hover:text-slate-600'
                  }`}
                  aria-label="Toggle Wishlist"
                >
                  <Heart className={`w-6 h-6 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            {/* Trust Block */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                  <Truck className="w-5 h-5 text-slate-600" />
                </div>
                <span className="font-medium">Free Shipping</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                  <RefreshCcw className="w-5 h-5 text-slate-600" />
                </div>
                <span className="font-medium">Easy Returns</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-5 h-5 text-slate-600" />
                </div>
                <span className="font-medium">Secure Payment</span>
              </div>
            </div>

            {/* Technical Specs */}
            <div className="bg-white rounded-xl p-6 border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Specifications</h3>
              <dl className="space-y-3 text-sm">
                <div className="grid grid-cols-3 gap-4 py-2 border-b border-slate-100">
                  <dt className="text-slate-500">Dimensions</dt>
                  <dd className="col-span-2 text-slate-900 font-medium">
                    {product.dimensions?.length || 0}" L x {product.dimensions?.width || 0}" W x {product.dimensions?.height || 0}" H
                  </dd>
                </div>
                <div className="grid grid-cols-3 gap-4 py-2">
                  <dt className="text-slate-500">Material</dt>
                  <dd className="col-span-2 text-slate-900 font-medium">{product.material || 'Premium Materials, Solid Frame'}</dd>
                </div>
              </dl>
            </div>
            
          </div>
        </div>

        {/* 3. Cross-Sell Section */}
        <div className="pt-16 border-t border-slate-200">
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">You Might Also Like</h2>
            <Link to="/products" className="text-blue-600 font-medium hover:text-blue-700 transition-colors hidden sm:block">
              View all products
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {SIMILAR_PRODUCTS.map((item) => (
              <ProductCard 
                key={item._id}
                product={item}
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;
