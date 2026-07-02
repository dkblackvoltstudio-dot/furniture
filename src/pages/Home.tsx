import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';
import { ArrowRight, Truck, ShieldCheck, RotateCcw, ChevronLeft, ChevronRight, Award, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductCardSkeleton } from '../components/ProductCardSkeleton';
import { mockProducts } from '../data/mockProducts';

// Hero images and content
const heroSlides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000",
    subtitle: "New Collection 2026",
    titleLine1: "Design Your Sanctuary",
    titleLine2: "With Minimalism.",
    description: "Curated pieces that blend comfort with architectural elegance."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=2000",
    subtitle: "Premium Quality",
    titleLine1: "Premium Comfort",
    titleLine2: "Unmatched Relaxation.",
    description: "Discover our new range of premium seating options for your living room."
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000",
    subtitle: "Exclusive Designs",
    titleLine1: "Elevate Your Space",
    titleLine2: "Modern & Timeless.",
    description: "Transform your home with furniture that speaks volumes."
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=2000",
    subtitle: "Workspace Essentials",
    titleLine1: "Boost Productivity",
    titleLine2: "Ergonomic & Stylish.",
    description: "Create an inspiring home office with our crafted desks and chairs."
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=2000",
    subtitle: "Bedroom Retreat",
    titleLine1: "Rest & Rejuvenate",
    titleLine2: "Peaceful Slumber.",
    description: "Transform your bedroom into a tranquil oasis of comfort."
  }
];

// TypeScript Interface
interface Product {
  _id: string;
  name: string;
  price: number;
  image?: string;
  category: string;
}

const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeCategoryTab, setActiveCategoryTab] = useState<string>('All Categories');

  const livingRoomData = [
    { name: "Sofas", image: "https://i.pinimg.com/736x/87/c3/7a/87c37a01a00eeb4d9f47956e82be6b4e.jpg" },
    { name: "Centre Tables", image: "https://i.pinimg.com/1200x/b6/39/3a/b6393aabc6de371034471e4074e1c1be.jpg" },
    { name: "Sofa Chairs", image: "https://i.pinimg.com/736x/b5/03/2a/b5032a184dd4a1ac8ba7ae9fde85e7e3.jpg" },
    { name: "Wall Art and Paintings", image: "https://i.pinimg.com/webp/1200x/65/89/ab/6589ab08e5f896511a0fc2cdecb0e1c0.webp" },
    { name: "Hanging Lights", image: "https://i.pinimg.com/736x/f0/87/f7/f087f73e225cf57a4f9a18a26972aa44.jpg" },
    { name: "Mandir", image: "https://i.pinimg.com/736x/6b/c0/f9/6bc0f9922423444e48c7f788fac658e0.jpg" },
    { name: "Chairs", image: "https://i.pinimg.com/webp/1200x/fc/89/46/fc8946424bcc8903fc40b3a94d444d36.webp" },
    { name: "Recliners", image: "https://i.pinimg.com/736x/b5/cb/dc/b5cbdcff48ae3fa52b9d7d9c16c9c53c.jpg" },
    { name: "TV and media units", image: "https://i.pinimg.com/1200x/b6/07/c2/b607c2983be296ce14084fca84e1191f.jpg" },
    { name: "Carpets", image: "https://i.pinimg.com/736x/ea/9b/c8/ea9bc8509fb643bd4505f28412b67398.jpg" },
    { name: "Curtains", image: "https://i.pinimg.com/736x/9d/c4/ca/9dc4ca1ec735dc1aa09f4d5e8273033b.jpg" },
  ];

  const bedRoomData = [
    { name: "Beds", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=400" },
    { name: "Wardrobes", image: "https://i.pinimg.com/webp/1200x/b9/57/d2/b957d21dd303b7839f4a078734ce388a.webp" },
    { name: "Dressing Tables", image: "https://i.pinimg.com/736x/b4/f1/7e/b4f17e741f99d0ae96bce1daf93a331f.jpg" },
    { name: "Bedside Tables", image: "https://i.pinimg.com/1200x/8d/54/8e/8d548e6de88192763d8b89bc0feb6f58.jpg" },
    { name: "Bedsheets", image: "https://i.pinimg.com/736x/f7/4e/3e/f74e3e476e5e558818150946b331b77b.jpg" },
    { name: "Mirrors", image: "https://i.pinimg.com/736x/a7/90/79/a7907929a3dcb0771384acd5a8d66902.jpg" },
    { name: "Mattresses", image: "https://i.pinimg.com/1200x/ec/16/10/ec1610ef8f1ee951cfebe46bd8bd5a87.jpg" },
    { name: "Vases", image: "https://i.pinimg.com/736x/05/85/7c/05857c66b2eb5e93691e9fa2c6a02cc4.jpg" },
  ];

  const categoryData: Record<string, { name: string; image: string }[]> = {
    'All Categories': [...livingRoomData, ...bedRoomData],
    'Living Room': livingRoomData,
    'Bed Room': bedRoomData,
    'Dining Room': [],
    'Study Room': [],
    'Solid Wood': [],
    'Engineered Wood': [],
    'Luxury Furniture': [],
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await api.get('/products');
        let fetchedProducts = response.data.products || [];
        setProducts([...fetchedProducts, ...mockProducts]);
        setLoading(false);
      } catch (err: any) {
        setProducts(mockProducts);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="flex flex-col">
      
      {/* --- 1. HERO SECTION --- */}
      <section className="relative h-screen w-full overflow-hidden bg-slate-900">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <img 
              src={heroSlides[currentSlide].image} 
              alt="Hero Slide" 
              className="h-full w-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-slate-900/80"></div>
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 pt-32 text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col items-center"
            >
              <span className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-[#FF4D3D]">
                {heroSlides[currentSlide].subtitle}
              </span>
              <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-white md:text-7xl">
                {heroSlides[currentSlide].titleLine1} <br /> 
                <span className="text-slate-300 italic font-light">{heroSlides[currentSlide].titleLine2}</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-slate-300">
                {heroSlides[currentSlide].description}
              </p>
              <div className="mt-10 flex gap-4">
                <Link to="/products" className="rounded-md bg-[#FF4D3D] px-8 py-4 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#e64332] hover:scale-105">
                  Shop Now
                </Link>
                <Link to="/products" className="rounded-md border border-white/30 bg-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20 flex items-center justify-center">
                  All Products
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Controls */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-black/20 text-white backdrop-blur-sm transition-all hover:bg-black/40 sm:left-8"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-black/20 text-white backdrop-blur-sm transition-all hover:bg-black/40 sm:right-8"
        >
          <ChevronRight size={24} />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 space-x-3">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentSlide === idx ? 'w-8 bg-[#FF4D3D]' : 'w-2 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </section>

      {/* --- SHOP BY CATEGORY SECTION --- */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-[#A66E43]">Shop All Things Home</h2>
          </motion.div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {Object.keys(categoryData).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveCategoryTab(tab)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium border transition-colors ${
                  activeCategoryTab === tab
                    ? 'border-[#FF4D3D] text-[#FF4D3D] bg-[#FFF5F4]'
                    : 'border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <AnimatePresence>
              {categoryData[activeCategoryTab]?.map((cat, idx) => (
                <motion.div
                  key={cat.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link to={`/products?category=${cat.name}`} className="group block text-center">
                    <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-slate-100 mb-3">
                      <img 
                        src={cat.image} 
                        alt={cat.name} 
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">{cat.name}</h3>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* --- 2. WHY CHOOSE US SECTION --- */}
      <section className="bg-gradient-to-b from-[#FAFAFA] to-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl md:text-3xl font-serif text-slate-900 tracking-tight">Why Choose Our Furniture?</h2>
            <div className="h-1 w-16 bg-[#FF4D3D] mx-auto mt-4 rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {/* Feature 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col items-center group"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#FFF5F4] shadow-sm border border-[#FFE1DE] transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-md">
                <Award className="h-6 w-6 text-[#FF4D3D]" />
              </div>
              <h3 className="mb-2 text-base font-bold text-slate-900">Premium Quality</h3>
              <p className="text-xs text-slate-600 leading-relaxed max-w-[220px]">
                Sustainably sourced oak, walnut, and top-grain leathers.
              </p>
            </motion.div>

            {/* Feature 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col items-center group"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#F4F9FF] shadow-sm border border-[#DCEBFF] transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-md">
                <Truck className="h-6 w-6 text-[#3D82FF]" />
              </div>
              <h3 className="mb-2 text-base font-bold text-slate-900">Fast Delivery</h3>
              <p className="text-xs text-slate-600 leading-relaxed max-w-[220px]">
                White-glove delivery service to your room of choice.
              </p>
            </motion.div>

            {/* Feature 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col items-center group"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#F2FCF5] shadow-sm border border-[#D3F5DD] transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-md">
                <ShieldCheck className="h-6 w-6 text-[#26B84A]" />
              </div>
              <h3 className="mb-2 text-base font-bold text-slate-900">Easy Assembly</h3>
              <p className="text-xs text-slate-600 leading-relaxed max-w-[220px]">
                Intelligent design for effortless setup in minutes.
              </p>
            </motion.div>

            {/* Feature 4 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col items-center group"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#FCF5FF] shadow-sm border border-[#F2D7FC] transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-md">
                <CreditCard className="h-6 w-6 text-[#B042F5]" />
              </div>
              <h3 className="mb-2 text-base font-bold text-slate-900">Secure Payment</h3>
              <p className="text-xs text-slate-600 leading-relaxed max-w-[220px]">
                Encrypted transactions for your peace of mind.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- 3. OFFER BANNER --- */}
      <section className="bg-white pt-16 pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-r from-[#dfcdc0] to-[#EBE0D7] flex flex-col md:flex-row shadow-xl"
          >
            
            {/* Text Content */}
            <div className="relative z-10 flex flex-col justify-center p-10 md:p-16 lg:p-20 md:w-1/2">
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#A66E43]"
              >
                Summer Sale
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="mb-4 text-4xl font-bold text-slate-900 md:text-5xl lg:text-6xl"
              >
                Up to 30% Off
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="mb-8 text-lg text-slate-700"
              >
                On selected collections
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Link to="/products" className="flex w-max items-center gap-2 rounded-full bg-[#FF4D3D] px-8 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#e64332] hover:scale-105">
                  SHOP NOW <ArrowRight size={16} />
                </Link>
              </motion.div>
            </div>

            {/* Image (simulating the room/chair) */}
            <div className="relative h-64 w-full md:h-auto md:w-1/2 overflow-hidden">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.7 }}
                src="https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&q=80&w=1200" 
                alt="Summer Sale Furniture" 
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              {/* Gradient overlay to blend image edge with the solid color background */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#dfcdc0] via-transparent to-transparent md:bg-gradient-to-l md:from-transparent md:via-[#dfcdc0]/20 md:to-[#dfcdc0]"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- STORE VISIT BANNER --- */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 text-center"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-[#A66E43]">Visit Our Store</h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative w-full overflow-hidden flex items-center justify-center bg-[#E8E1D9] rounded-sm py-16 px-8 md:px-24"
          >
            {/* Background texture image if needed, for now using solid background matching the screenshot */}
            <div 
              className="absolute inset-0 opacity-40 bg-cover bg-center mix-blend-multiply"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1618220179428-22790b46a0eb?auto=format&fit=crop&q=80&w=2000')" }}
            ></div>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 w-full">
              <div className="text-center md:text-left text-slate-900">
                <h3 className="text-xl md:text-2xl italic font-serif mb-1">Too Many Choices, No Clarity?</h3>
                <p className="text-2xl md:text-3xl font-medium tracking-tight">Get A Free Design Consultation In-Store.</p>
              </div>
              <div className="flex items-center">
                <Link to="/store" className="flex items-center gap-1 text-xl md:text-2xl font-bold text-slate-900 hover:text-[#FF4D3D] transition-colors group">
                  <span className="border-b-[3px] border-slate-900 pb-0.5 group-hover:border-[#FF4D3D] leading-none">Visit Today</span>
                  <ChevronRight className="h-6 w-6 md:h-8 md:w-8" strokeWidth={3} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- 4. FEATURED PRODUCTS SECTION (BEST SELLERS) --- */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#FF4D3D]">Best Sellers</h2>
            <h3 className="mt-2 text-3xl font-serif text-slate-900">Trending Now</h3>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[...Array(4)].map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : error ? (
            <div className="text-center text-red-500 py-10">{error}</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {products.slice(0, 4).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
          
          {!loading && products.length === 0 && (
            <p className="text-center text-slate-500 py-10">No products found in our collection.</p>
          )}
        </div>
      </section>
      {/* --- 5. TESTIMONIALS SECTION --- */}
      <section className="bg-white py-12 pb-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4">
            
            {/* Left Header Box */}
            <div className="w-full lg:w-1/3 bg-[#F7F7F7] p-10 flex flex-col justify-center items-start lg:items-center text-center lg:text-left relative overflow-hidden rounded-sm min-h-[300px]">
              <div className="absolute top-8 left-8 flex items-center">
                 <span className="text-6xl text-[#FF4D3D] font-serif leading-[0] mt-6">“</span>
                 <div className="h-[2px] w-20 bg-slate-200 ml-6"></div>
              </div>
              
              <div className="mt-12 lg:text-left w-full pl-4">
                <h2 className="text-3xl md:text-4xl font-bold text-[#FF4D3D] leading-tight text-left">
                  See Why<br/>They Love Us
                </h2>
                <p className="mt-6 text-slate-700 font-medium text-lg text-left">
                  Trusted By Over 11 Million Customers
                </p>
              </div>
              
              <div className="absolute bottom-8 right-8 flex items-center justify-end w-full">
                 <div className="h-[2px] w-32 bg-slate-200 mr-6"></div>
                 <span className="text-6xl text-[#FF4D3D] font-serif leading-[0] mb-2 rotate-180 inline-block">“</span>
              </div>
            </div>

            {/* Right Reviews Grid */}
            <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Review 1 */}
              <div className="bg-[#F7F7F7] p-6 flex flex-col justify-between relative rounded-sm overflow-hidden min-h-[160px]">
                <div className="flex justify-between items-start z-10 w-3/4">
                  <div className="flex-shrink-0">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" alt="Michelle Rose" className="w-12 h-12 rounded-full object-cover"/>
                  </div>
                  <div className="ml-4">
                    <p className="text-slate-600 text-[13px] italic mb-3 leading-relaxed">
                      "I absolutely love this table! The moment I saw it on the website, I knew it would be perfect for my room."
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-700 font-semibold text-xs">- Michelle Rose</span>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <svg key={star} className={`w-3 h-3 ${star <= 4 ? 'text-[#FFB800]' : 'text-[#FFB800] opacity-50'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute right-[-15px] top-4 w-[120px] h-[130px] rotate-[10deg] shadow-lg border-4 border-white bg-white">
                  <img src="https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=300" className="w-full h-full object-cover" alt="Table"/>
                </div>
              </div>

              {/* Review 2 */}
              <div className="bg-[#F7F7F7] p-6 flex flex-col justify-between relative rounded-sm overflow-hidden min-h-[160px]">
                <div className="flex justify-between items-start z-10 w-3/4">
                  <div className="flex-shrink-0">
                    <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=150" alt="Paras Chugh" className="w-12 h-12 rounded-full object-cover"/>
                  </div>
                  <div className="ml-4">
                    <p className="text-slate-600 text-[13px] italic mb-3 leading-relaxed">
                      “My recent purchase was a pillow with a gift card discount. I'll recommend to everyone!”
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-700 font-semibold text-xs">- Paras Chugh</span>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <svg key={star} className={`w-3 h-3 ${star <= 4 ? 'text-[#FFB800]' : 'text-slate-300'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute right-[-15px] top-4 w-[120px] h-[130px] rotate-[-8deg] shadow-lg border-4 border-white bg-white">
                  <img src="https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&q=80&w=300" className="w-full h-full object-cover" alt="Pillow"/>
                </div>
              </div>

              {/* Review 3 */}
              <div className="bg-[#F7F7F7] p-6 flex flex-col justify-between relative rounded-sm overflow-hidden min-h-[160px]">
                <div className="flex justify-between items-start z-10 w-3/4">
                  <div className="flex-shrink-0">
                    <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150" alt="Prabhas Upadhyay" className="w-12 h-12 rounded-full object-cover grayscale"/>
                  </div>
                  <div className="ml-4">
                    <p className="text-slate-600 text-[13px] italic mb-3 leading-relaxed">
                      “Brought this wonderful and really strong Pen Stand, Love this.”
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-700 font-semibold text-xs">- Prabhas Upadhyay</span>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <svg key={star} className={`w-3 h-3 ${star <= 4 ? 'text-[#FFB800]' : 'text-[#FFB800] opacity-50'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute right-[-15px] top-4 w-[120px] h-[130px] rotate-[15deg] shadow-lg border-4 border-white bg-white">
                  <img src="https://images.unsplash.com/photo-1507019412197-a7eb2db2a9a7?auto=format&fit=crop&q=80&w=300" className="w-full h-full object-cover" alt="Pen Stand"/>
                </div>
              </div>

              {/* Review 4 */}
              <div className="bg-[#F7F7F7] p-6 flex flex-col justify-between relative rounded-sm overflow-hidden min-h-[160px]">
                <div className="flex justify-between items-start z-10 w-3/4">
                  <div className="flex-shrink-0">
                    <img src="https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&q=80&w=150" alt="Jayavant Jadhav" className="w-12 h-12 rounded-full object-cover"/>
                  </div>
                  <div className="ml-4">
                    <p className="text-slate-600 text-[13px] italic mb-3 leading-relaxed">
                      "The Leatherette RHS Sectional Sofa in Brown looks very nice and offers comfortable seating."
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-700 font-semibold text-xs">- Jayavant Jadhav</span>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <svg key={star} className={`w-3 h-3 ${star <= 4 ? 'text-[#FFB800]' : 'text-[#FFB800] opacity-50'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute right-[-15px] top-4 w-[120px] h-[130px] rotate-[-12deg] shadow-lg border-4 border-white bg-white">
                  <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=300" className="w-full h-full object-cover" alt="Sofa"/>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
