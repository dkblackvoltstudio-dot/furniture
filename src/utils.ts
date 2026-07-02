export const getProductImage = (product: { name: string; image?: string }) => {
  return product.image || 'https://images.unsplash.com/photo-1586023492125-27b2c045efd1?q=80&w=1000';
};
