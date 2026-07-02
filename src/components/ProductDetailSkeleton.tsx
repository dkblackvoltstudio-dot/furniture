import { ChevronRight } from 'lucide-react';

export const ProductDetailSkeleton = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-8 lg:py-12 animate-pulse">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Skeleton */}
        <nav className="flex items-center space-x-2 text-sm mb-8">
          <div className="w-12 h-4 bg-slate-200 rounded"></div>
          <ChevronRight className="w-4 h-4 text-slate-300 mx-1" />
          <div className="w-20 h-4 bg-slate-200 rounded"></div>
          <ChevronRight className="w-4 h-4 text-slate-300 mx-1" />
          <div className="w-32 h-4 bg-slate-200 rounded"></div>
        </nav>

        {/* Top Half: Gallery & Decision Panel */}
        <div className="flex flex-col lg:flex-row gap-12 mb-20">
          
          {/* Left: Gallery Skeleton */}
          <div className="w-full lg:w-3/5 flex flex-col md:flex-row-reverse gap-4">
            {/* Main Image */}
            <div className="w-full md:w-4/5 aspect-[4/3] md:aspect-[4/5] bg-slate-200 rounded-xl"></div>
            {/* Thumbnail Strip */}
            <div className="w-full md:w-1/5 flex md:flex-col gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex-shrink-0 w-20 h-20 md:w-full md:h-28 rounded-lg bg-slate-200"></div>
              ))}
            </div>
          </div>

          {/* Right: Decision Panel Skeleton */}
          <div className="w-full lg:w-2/5 flex flex-col">
            <div className="mb-6">
              <div className="w-24 h-4 bg-slate-200 rounded mb-4"></div>
              <div className="w-3/4 h-10 bg-slate-200 rounded mb-4 mt-2"></div>
              <div className="w-32 h-8 bg-slate-200 rounded"></div>
            </div>

            <div className="mb-8 space-y-3">
              <div className="w-full h-4 bg-slate-200 rounded"></div>
              <div className="w-full h-4 bg-slate-200 rounded"></div>
              <div className="w-5/6 h-4 bg-slate-200 rounded"></div>
            </div>

            {/* Action Block */}
            <div className="mb-8 border-y border-slate-200 py-8 space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-6 bg-slate-200 rounded"></div>
                <div className="w-32 h-12 bg-slate-200 rounded-lg"></div>
              </div>

              <div className="flex gap-4">
                <div className="flex-1 h-14 bg-slate-200 rounded-lg"></div>
                <div className="w-14 h-14 bg-slate-200 rounded-lg"></div>
              </div>
            </div>

            {/* Trust Block */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-200 flex-shrink-0"></div>
                  <div className="w-24 h-4 bg-slate-200 rounded"></div>
                </div>
              ))}
            </div>

            {/* Technical Specs */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 space-y-4">
              <div className="w-32 h-6 bg-slate-200 rounded mb-4"></div>
              <div className="grid grid-cols-3 gap-4 py-2 border-b border-slate-100">
                <div className="w-20 h-4 bg-slate-200 rounded"></div>
                <div className="col-span-2 w-3/4 h-4 bg-slate-200 rounded"></div>
              </div>
              <div className="grid grid-cols-3 gap-4 py-2">
                <div className="w-20 h-4 bg-slate-200 rounded"></div>
                <div className="col-span-2 w-3/4 h-4 bg-slate-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
