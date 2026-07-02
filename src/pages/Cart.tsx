import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag, ShieldCheck } from 'lucide-react';
import { getProductImage } from '../utils';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, totalPrice } = useCart();

  // 1. Handle the "Empty Cart" state
  if (cart.length === 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
        <div className="rounded-full bg-slate-100 p-6">
          <ShoppingBag className="h-12 w-12 text-slate-400" />
        </div>
        <h2 className="mt-6 text-2xl font-bold text-slate-900">Your cart is empty</h2>
        <p className="mt-2 text-slate-500">Looks like you haven't added any furniture yet.</p>
        <Link
          to="/products"
          className="mt-8 rounded-md bg-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-blue-700"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Shopping Cart</h1>
        <p className="mt-2 text-sm text-slate-500">You have {cart.length} items in your basket.</p>

        <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12">
          
          {/* --- LEFT SIDE: ITEM LIST (8 Columns) --- */}
          <div className="lg:col-span-8">
            <ul className="divide-y divide-slate-200">
              {cart.map((item) => (
                <li key={item.id} className="flex py-6 sm:py-10">
                  {/* Product Image */}
                  <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-slate-200 bg-slate-50 sm:h-32 sm:w-32">
                    <img
                      src={getProductImage(item)}
                      alt={item.name}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="ml-4 flex flex-1 flex-col justify-between sm:ml-6">
                    <div className="flex justify-between text-base font-semibold text-slate-900">
                      <Link to={`/product/${item.id}`} className="hover:text-blue-600 transition-colors">
                        {item.name}
                      </Link>
                      <p className="ml-4">₹{item.price.toLocaleString('en-IN')}</p>
                    </div>

                    <div className="flex flex-1 items-end justify-between text-sm">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-slate-200 rounded-md">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-1 hover:bg-slate-100 text-slate-600 transition-colors"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="px-4 font-medium text-slate-900">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-1 hover:bg-slate-100 text-slate-600 transition-colors"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="flex items-center gap-1 text-red-500 hover:text-red-700 transition-colors font-medium"
                      >
                        <Trash2 className="h-4 w-4" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Back to Shopping Link */}
            <div className="mt-8">
              <Link to="/products" className="flex items-center text-sm text-blue-600 hover:underline">
                <ArrowLeft className="h-4 w-4 mr-2" /> Continue Shopping
              </Link>
            </div>
          </div>

          {/* --- RIGHT SIDE: ORDER SUMMARY (4 Columns) --- */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 rounded-lg bg-slate-50 p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Subtotal</span>
                  <span>₹{totalPrice.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Shipping</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Tax (GST)</span>
                  <span>₹0.00</span>
                </div>
                <div className="border-t border-slate-200 pt-4 flex justify-between text-base font-bold text-slate-900">
                  <span>Total</span>
                  <span>₹{totalPrice.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <Link 
                to="/checkout" 
                className="mt-8 block w-full text-center rounded-md bg-blue-600 py-4 text-base font-semibold text-white shadow-lg transition-all hover:bg-blue-700 active:scale-95"
              >
                Proceed to Checkout
              </Link>

              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="h-4 w-4" />
                Secure & Encrypted Payment
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Cart;
