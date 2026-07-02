export const ProductCardSkeleton = () => {
  return (
    <div className="group relative bg-white overflow-hidden animate-pulse">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
        {/* Mock Badge */}
        <div className="absolute top-4 left-4 bg-slate-300 w-24 h-6 rounded-sm"></div>
        {/* Mock Bottom Badge */}
        <div className="absolute bottom-4 left-4 bg-slate-300 w-12 h-6 rounded"></div>
        {/* Mock Wishlist */}
        <div className="absolute bottom-4 right-4 bg-slate-300 w-8 h-8 rounded-full"></div>
      </div>
      <div className="pt-4 flex justify-between items-start gap-4">
        <div className="w-2/3 h-5 bg-slate-200 rounded"></div>
        <div className="w-1/4 h-5 bg-slate-200 rounded"></div>
      </div>
    </div>
  );
};
