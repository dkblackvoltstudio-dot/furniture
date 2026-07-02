import { useState } from 'react';
import { useCart } from '../context/CartContext';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';
import { Loader2, CheckCircle2 } from 'lucide-react';

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  // Form State
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Address State
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    zipCode: '',
  });

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // 1. Prepare the Order Payload for the Backend
    // We map our Cart items to the format the Backend expects
    const orderItems = cart.map(item => ({
      product: item.id,
      quantity: item.quantity,
      price: item.price
    }));

    const orderPayload = {
      orderItems,
      totalPrice,
      // In a real app, you'd send address info to the backend too
      shippingAddress: formData 
    };

    try {
      // 2. Call the Backend API we built in Step 7
      // Note: This requires the user to be logged in (JWT Token)
      await api.post('/orders', orderPayload);

      // 3. Success! Clear the cart and show success message
      clearCart();
      setSuccess(true);
    } catch (err: any) {
      setError(err.response?.data?.message || "Checkout failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center text-center px-4">
        <div className="rounded-full bg-green-100 p-4 mb-6">
          <CheckCircle2 className="h-12 w-12 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900">Order Placed! 🎉</h2>
        <p className="mt-4 text-slate-500 max-w-md">
          Thank you for your purchase. Your furniture is being prepared for shipment.
        </p>
        <button 
          onClick={() => navigate('/products')}
          className="mt-8 rounded-md bg-blue-600 px-8 py-3 text-white font-semibold shadow-lg hover:bg-blue-700 transition-all"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Checkout</h1>

      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        {/* LEFT SIDE: SHIPPING FORM */}
        <form onSubmit={handleCheckout} className="space-y-6">
          <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Shipping Information</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input
                  required
                  type="text"
                  className="w-full rounded-md border border-slate-300 px-4 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Shipping Address</label>
                <input
                  required
                  type="text"
                  className="w-full rounded-md border border-slate-300 px-4 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                  placeholder="123 Main St, Apartment 4B"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                  <input
                    required
                    type="text"
                    className="w-full rounded-md border border-slate-300 px-4 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                    placeholder="Mumbai"
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Zip Code</label>
                  <input
                    required
                    type="text"
                    className="w-full rounded-md border border-slate-300 px-4 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                    placeholder="400001"
                    value={formData.zipCode}
                    onChange={(e) => setFormData({...formData, zipCode: e.target.value})}
                  />
                </div>
              </div>
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-50 text-red-600 text-sm rounded-md border border-red-100">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-4 rounded-md font-bold text-lg shadow-lg hover:bg-blue-700 transition-all disabled:bg-slate-300 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {loading ? <Loader2 className="animate-spin mr-2" /> : null}
            {loading ? "Processing..." : `Pay ₹${totalPrice.toLocaleString('en-IN')}`}
          </button>
        </form>

        {/* RIGHT SIDE: ORDER SUMMARY PREVIEW */}
        <div className="sticky top-24 bg-slate-50 rounded-lg p-6 h-fit border border-slate-200">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Order Summary</h2>
          <div className="space-y-3">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-slate-600">{item.quantity}x {item.name}</span>
                <span className="font-medium text-slate-900">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
              </div>
            ))}
            <div className="border-t border-slate-200 pt-4 flex justify-between text-lg font-bold text-slate-900">
              <span>Total</span>
              <span>₹{totalPrice.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
