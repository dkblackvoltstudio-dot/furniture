import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';
import { ChevronDown, SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';
import { ProductCardSkeleton } from '../components/ProductCardSkeleton';
import { mockProducts } from '../data/mockProducts';

interface Product {
  _id: string;
  name: string;
  price: number;
  image?: string;
  category: string;
}

const ProductListing = () => {
  const [searchParams] = useSearchParams();

  // 1. State for Products and Loading
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // 2. State for Filters
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [subcategory, setSubcategory] = useState(searchParams.get('subcategory') || '');

  // UI States
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [sortBy, setSortBy] = useState('Relevance');
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 40;

  // Sync state with URL parameters when they change
  useEffect(() => {
    setSearch(searchParams.get('search') || '');
    setCategory(searchParams.get('category') || '');
    setSubcategory(searchParams.get('subcategory') || '');
  }, [searchParams]);

  // 3. Fetch Data whenever any filter changes
  useEffect(() => {
    const fetchFilteredProducts = async () => {
      try {
        setLoading(true);
        // We pass our state directly to the backend as Query Parameters
        const response = await api.get('/products', {
          params: {
            search: search || undefined,
            category: category || undefined,
          },
        });
        
        let filteredProducts = response.data.products || [];
        
        // Combine backend products with mock products to ensure all are visible
        let allProducts = [...filteredProducts, ...mockProducts];
        
        if (category) {
          allProducts = allProducts.filter(p => p.category === category);
        }
        if (subcategory) {
          allProducts = allProducts.filter((p: Product) => p.name.includes(subcategory));
        }
        
        setProducts(allProducts);
        setLoading(false);
      } catch (err: any) {
        let fallbackProducts = mockProducts;
        if (category) fallbackProducts = fallbackProducts.filter(p => p.category === category);
        if (subcategory) fallbackProducts = fallbackProducts.filter(p => p.name.includes(subcategory));
        
        setProducts(fallbackProducts);
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(() => {
      fetchFilteredProducts();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [search, category, subcategory]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, category, subcategory, sortBy]);

  const displayCategory = category || 'All Products';

  const getSortedProducts = () => {
    let sorted = [...products];
    switch (sortBy) {
      case 'Lowest Priced First':
        return sorted.sort((a, b) => a.price - b.price);
      case 'Highest Priced First':
        return sorted.sort((a, b) => b.price - a.price);
      case 'Newest':
        return sorted.reverse(); // Mocking newest
      // Relevance, Fastest Shipping, Customer Ratings - mock/default order
      default:
        return sorted;
    }
  };

  const sortedProducts = getSortedProducts();
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);
  
  const currentProducts = sortedProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <nav className="flex text-[13px] text-slate-400 font-medium">
          <Link to="/" className="hover:text-slate-900 transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-slate-900">{displayCategory}</span>
        </nav>
      </div>

      {/* Header Section */}
      <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8 text-center">
        <div className="flex items-end justify-center gap-3 mb-4">
          <h1 className="text-[40px] font-semibold text-[#45423E] leading-none">{displayCategory}</h1>
          <span className="text-[15px] text-[#45423E] pb-1">{products.length} Products</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between py-4 border-b border-t border-slate-200 mb-8 bg-slate-50 px-4 mt-8">
          <div className="flex items-center gap-3">
            <span className="text-[14px] font-medium text-slate-700">Filter By</span>
            <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 text-[14px] text-slate-700 font-medium rounded-sm">
              Color Swatch
            </button>
            <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 text-[14px] text-slate-700 font-medium rounded-sm">
              Brand
            </button>
            <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 text-[14px] text-slate-700 font-medium rounded-sm">
              Promotions
            </button>
            <button onClick={() => setIsFilterModalOpen(true)} className="text-[14px] text-[#FF7043] font-medium hover:underline ml-2">
              More Filters
            </button>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-[14px] font-medium text-slate-700">Sort By</span>
            <div className="relative">
              <button 
                onClick={() => setIsSortOpen(!isSortOpen)}
                className="flex items-center justify-between w-52 px-3 py-2 border border-slate-200 bg-white text-[14px] text-slate-900 font-medium rounded-sm"
              >
                {sortBy} <ChevronDown className="w-4 h-4 text-slate-500" />
              </button>
              {isSortOpen && (
                <div className="absolute right-0 mt-1 w-52 bg-white border border-slate-200 shadow-lg z-10 rounded-sm py-1">
                  {['Relevance', 'Lowest Priced First', 'Highest Priced First', 'Fastest Shipping', 'Newest', 'Customer Ratings'].map(option => (
                    <button 
                      key={option}
                      onClick={() => { setSortBy(option); setIsSortOpen(false); }}
                      className={`block w-full text-left px-4 py-2 text-[14px] ${sortBy === option ? 'bg-orange-50 text-slate-900' : 'text-slate-700 hover:bg-slate-50'}`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-20 text-red-500">{error}</div>
        ) : (
          <>
            {currentProducts.length > 0 ? (
              <>
                <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                  {currentProducts.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>
                
                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center mt-12 gap-2">
                    <button
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="px-4 py-2 border border-slate-200 text-slate-700 disabled:opacity-50 hover:bg-slate-50 transition-colors"
                    >
                      Previous
                    </button>
                    
                    <div className="flex gap-1">
                      {[...Array(totalPages)].map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setCurrentPage(i + 1)}
                          className={`w-10 h-10 flex items-center justify-center border ${
                            currentPage === i + 1 
                              ? 'bg-slate-900 text-white border-slate-900' 
                              : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {i + 1}
                        </button>
                      ))}
                    </div>
                    
                    <button
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                      className="px-4 py-2 border border-slate-200 text-slate-700 disabled:opacity-50 hover:bg-slate-50 transition-colors"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-20">
                <p className="text-slate-500">No products match your filters.</p>
              </div>
            )}
          </>
        )}
      </div>

      {/* Filters Sidebar Modal */}
      {isFilterModalOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsFilterModalOpen(false)}></div>
          <div className="relative w-80 bg-white h-full shadow-xl flex flex-col">
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200">
              <h2 className="text-[20px] font-semibold text-slate-900">Apply Filters</h2>
              <button onClick={() => setIsFilterModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <div className="mb-6">
                <button className="flex items-center justify-between w-full py-2 font-medium text-slate-900">
                  Color Swatch <ChevronDown className="w-4 h-4" />
                </button>
                <div className="mt-4 space-y-4">
                  {[
                    {name: 'Grey', count: 254, color: '#808080'},
                    {name: 'Brown', count: 177, color: '#A52A2A'},
                    {name: 'Blue', count: 175, color: '#0000FF'},
                    {name: 'Beige', count: 107, color: '#F5F5DC'},
                    {name: 'Green', count: 59, color: '#00FF00'},
                    {name: 'Cream', count: 45, color: '#FFFDD0'},
                    {name: 'White', count: 42, color: '#FFFFFF', border: true},
                    {name: 'Red', count: 35, color: '#FF0000'},
                    {name: 'Yellow', count: 20, color: '#FFFF00'}
                  ].map(c => (
                    <label key={c.name} className="flex items-center justify-between cursor-pointer group">
                      <div className="flex items-center gap-3">
                        <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900 cursor-pointer" />
                        <span className="text-[14px] text-slate-700 group-hover:text-slate-900">{c.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[13px] text-slate-400">({c.count})</span>
                        <div className={`w-5 h-5 rounded-sm ${c.border ? 'border border-slate-200' : ''}`} style={{backgroundColor: c.color}}></div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {['Brand', 'Price', 'Promotions', 'Country of Origin', 'Material', 'Set Contents', 'Collections', 'Dimension', 'Discount'].map(filterName => (
                <div key={filterName} className="border-t border-slate-100 py-4">
                  <button className="flex items-center justify-between w-full font-medium text-slate-900 text-[15px]">
                    {filterName} <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-slate-200 flex items-center gap-3 bg-white">
              <button 
                onClick={() => setIsFilterModalOpen(false)}
                className="flex-1 py-3 bg-white border border-slate-200 text-slate-700 font-semibold text-[13px] tracking-wide rounded-sm"
              >
                CLEAR ALL
              </button>
              <button 
                onClick={() => setIsFilterModalOpen(false)}
                className="flex-1 py-3 bg-[#C89B7B] text-white font-semibold text-[13px] tracking-wide rounded-sm"
              >
                APPLY
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductListing;
