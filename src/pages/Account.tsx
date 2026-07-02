import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import {
  Package,
  User as UserIcon,
  LogOut,
  FileText,
  Check,
  X,
  Plus
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import api from '../api/axios';

const Account = () => {
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"profile" | "orders" | "products" | "admin">("profile");

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", address: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // For product upload
  const [productData, setProductData] = useState({
    name: "", sku: "", description: "", price: "", stock: "", 
    length: "", width: "", height: "", category: "Sofas & Loungers"
  });
  const [productLoading, setProductLoading] = useState(false);
  const [productMsg, setProductMsg] = useState<{type: 'error' | 'success', text: string} | null>(null);

  // Admin State
  const [sellers, setSellers] = useState<any[]>([]);
  const [sellersLoading, setSellersLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({ 
        name: user.name || "", 
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || ""
      });
    }
  }, [user]);

  const fetchSellers = async () => {
    if (user?.role !== 'admin') return;
    setSellersLoading(true);
    try {
      const token = localStorage.getItem("userToken");
      const res = await api.get("/auth/sellers", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSellers(res.data);
    } catch (error: any) {
      if (error.response?.status === 401) logout();
      console.error("Failed to fetch sellers:", error);
    } finally {
      setSellersLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'admin') {
      fetchSellers();
    }
  }, [activeTab]);

  const toggleSellerVerification = async (sellerId: string, currentStatus: boolean) => {
    try {
      const token = localStorage.getItem("userToken");
      const res = await api.put(`/auth/sellers/${sellerId}/verify`, 
        { isVerified: !currentStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      fetchSellers(); // Refresh list
    } catch (error: any) {
      if (error.response?.status === 401) logout();
      console.error("Failed to update verification status:", error);
    }
  };

  const handleSaveProfile = async () => {
    if (user) {
      setLoading(true);
      setError(null);
      setSuccessMsg(null);
      try {
        const token = localStorage.getItem("userToken");
        const response = await api.put("/auth/profile", formData, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = response.data;
        updateUser({ ...user, name: data.name, email: data.email, phone: data.phone, address: data.address });
        setIsEditing(false);
        setSuccessMsg("Profile updated successfully!");
        setTimeout(() => setSuccessMsg(null), 3000);
      } catch (err: any) {
        if (err.response?.status === 401) {
          logout();
          return;
        }
        setError(err.response?.data?.message || err.message || "Failed to update profile");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProductLoading(true);
    setProductMsg(null);
    try {
      const token = localStorage.getItem("userToken");
      const payload = {
        name: productData.name,
        sku: productData.sku,
        description: productData.description,
        price: Number(productData.price),
        stock: Number(productData.stock),
        category: productData.category,
        dimensions: {
          length: Number(productData.length),
          width: Number(productData.width),
          height: Number(productData.height)
        }
      };
      
      const response = await api.post("/products", payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProductMsg({ type: 'success', text: "Product uploaded successfully!" });
      setProductData({
        name: "", sku: "", description: "", price: "", stock: "", 
        length: "", width: "", height: "", category: "Sofas & Loungers"
      });
      setTimeout(() => setProductMsg(null), 3000);
    } catch (err: any) {
      if (err.response?.status === 401) {
        logout();
        return;
      }
      setProductMsg({ type: 'error', text: err.response?.data?.message || err.message || "Failed to add product" });
    } finally {
      setProductLoading(false);
    }
  };

  // Empty orders list to show empty state
  const mockOrders: any[] = [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-800";
      case "Shipped":
        return "bg-blue-100 text-blue-800";
      case "Processing":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-slate-100 text-slate-800";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">My Account</h1>
          <p className="text-slate-500 mt-2">
            Manage your profile and track your orders
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 space-y-2">
              <button
                onClick={() => setActiveTab("profile")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === "profile"
                    ? "bg-[#FFF5F4] text-[#FF4D3D]"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <UserIcon className="h-5 w-5" />
                Profile Details
              </button>

              <button
                onClick={() => setActiveTab("orders")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === "orders"
                    ? "bg-[#FFF5F4] text-[#FF4D3D]"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Package className="h-5 w-5" />
                My Orders
              </button>

              {user?.role === "seller" && (
                <button
                  onClick={() => setActiveTab("products")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === "products"
                      ? "bg-[#FFF5F4] text-[#FF4D3D]"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Plus className="h-5 w-5" />
                  Upload Product
                </button>
              )}

              {user?.role === "admin" && (
                <button
                  onClick={() => setActiveTab("admin")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === "admin"
                      ? "bg-[#FFF5F4] text-[#FF4D3D]"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Check className="h-5 w-5" />
                  Admin Dashboard
                </button>
              )}

              <div className="pt-4 mt-4 border-t border-slate-100">
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="h-5 w-5" />
                  Logout
                </button>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8">
              {/* Profile View */}
              {activeTab === "profile" && (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <h2 className="text-xl font-bold text-slate-900 mb-6">
                    Profile Details
                  </h2>

                  {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
                      {error}
                    </div>
                  )}
                  {successMsg && (
                    <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">
                      {successMsg}
                    </div>
                  )}

                  <div className="max-w-md space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        disabled={!isEditing}
                        value={isEditing ? formData.name || "" : user?.name || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className={`w-full px-4 py-3 border rounded-lg text-slate-700 focus:outline-none transition-colors ${
                          isEditing
                            ? "bg-white border-blue-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 shadow-sm"
                            : "bg-slate-50 border-slate-200"
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        disabled={!isEditing}
                        value={isEditing ? formData.email || "" : user?.email || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className={`w-full px-4 py-3 border rounded-lg text-slate-700 focus:outline-none transition-colors ${
                          isEditing
                            ? "bg-white border-blue-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 shadow-sm"
                            : "bg-slate-50 border-slate-200"
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        disabled={!isEditing}
                        value={isEditing ? formData.phone || "" : user?.phone || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className={`w-full px-4 py-3 border rounded-lg text-slate-700 focus:outline-none transition-colors ${
                          isEditing
                            ? "bg-white border-blue-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 shadow-sm"
                            : "bg-slate-50 border-slate-200"
                        }`}
                        placeholder={isEditing ? "Enter your phone number" : "Not set"}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Address
                      </label>
                      <textarea
                        disabled={!isEditing}
                        value={isEditing ? formData.address || "" : user?.address || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, address: e.target.value })
                        }
                        rows={3}
                        className={`w-full px-4 py-3 border rounded-lg text-slate-700 focus:outline-none transition-colors resize-none ${
                          isEditing
                            ? "bg-white border-blue-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 shadow-sm"
                            : "bg-slate-50 border-slate-200"
                        }`}
                        placeholder={isEditing ? "Enter your delivery address" : "Not set"}
                      />
                    </div>

                    <div className="pt-2">
                      {isEditing ? (
                        <div className="flex items-center gap-3">
                          <button
                            onClick={handleSaveProfile}
                            disabled={loading}
                            className="flex items-center justify-center gap-2 px-6 py-3 bg-[#FF4D3D] text-white font-medium rounded-lg hover:bg-[#e64332] transition-colors min-w-[150px] disabled:opacity-70"
                          >
                            {loading ? (
                              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                              <>
                                <Check className="w-4 h-4" />
                                Save Changes
                              </>
                            )}
                          </button>
                          <button
                            onClick={() => {
                              setIsEditing(false);
                              if (user)
                                setFormData({
                                  name: user.name || "",
                                  email: user.email || "",
                                  phone: user.phone || "",
                                  address: user.address || "",
                                });
                            }}
                            className="flex items-center gap-2 px-6 py-3 bg-white text-slate-700 font-medium rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
                          >
                            <X className="w-4 h-4" />
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setIsEditing(true)}
                          className="px-6 py-3 bg-[#FF4D3D] text-white font-medium rounded-lg hover:bg-[#e64332] transition-colors"
                        >
                          Edit Profile
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Orders View */}
              {activeTab === "orders" && (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <h2 className="text-xl font-bold text-slate-900 mb-6">
                    Order History
                  </h2>

                  {mockOrders.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-200 text-sm text-slate-500">
                            <th className="py-4 font-medium">Order ID</th>
                            <th className="py-4 font-medium">Date</th>
                            <th className="py-4 font-medium text-right">
                              Total
                            </th>
                            <th className="py-4 font-medium text-right">
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {mockOrders.map((order) => (
                            <tr key={order.id} className="text-sm">
                              <td className="py-4 font-medium text-slate-900">
                                {order.id}
                              </td>
                              <td className="py-4 text-slate-500">
                                {order.date}
                              </td>
                              <td className="py-4 font-medium text-slate-900 text-right">
                                ₹{order.total.toLocaleString("en-IN")}
                              </td>
                              <td className="py-4 text-right">
                                <span
                                  className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}
                                >
                                  {order.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-16">
                      <div className="mx-auto w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                        <FileText className="h-8 w-8 text-slate-400" />
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-2">
                        No orders found
                      </h3>
                      <p className="text-slate-500 mb-6">
                        You haven't placed any orders yet.
                      </p>
                      <Link
                        to="/products"
                        className="inline-flex px-6 py-3 bg-[#FF4D3D] text-white font-medium rounded-lg hover:bg-[#e64332] transition-colors"
                      >
                        Start Shopping
                      </Link>
                    </div>
                  )}
                </div>
              )}

              {/* Products Upload View (Sellers Only) */}
              {activeTab === "products" && user?.role === "seller" && (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <h2 className="text-xl font-bold text-slate-900 mb-6">
                    Upload New Product
                  </h2>

                  {!user?.isVerified ? (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center">
                      <div className="mx-auto w-12 h-12 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mb-4">
                        <Package className="h-6 w-6" />
                      </div>
                      <h3 className="text-lg font-semibold text-yellow-800 mb-2">Account Pending Verification</h3>
                      <p className="text-yellow-700">
                        Your seller account is currently under review by our admin team. You will be able to upload products once your account is verified.
                      </p>
                    </div>
                  ) : (
                    <>
                      {productMsg && (
                        <div className={`mb-6 p-4 rounded-lg text-sm border ${productMsg.type === 'error' ? 'bg-red-50 text-red-600 border-red-200' : 'bg-green-50 text-green-700 border-green-200'}`}>
                          {productMsg.text}
                        </div>
                      )}

                      <form onSubmit={handleProductSubmit} className="space-y-6 max-w-2xl">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Product Name</label>
                            <input
                              type="text"
                              required
                              value={productData.name}
                              onChange={(e) => setProductData({...productData, name: e.target.value})}
                              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                              placeholder="E.g. Modern Velvet Sofa"
                            />
                          </div>
                      
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">SKU</label>
                        <input
                          type="text"
                          required
                          value={productData.sku}
                          onChange={(e) => setProductData({...productData, sku: e.target.value})}
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                          placeholder="E.g. SOFA-VEL-001"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
                      <textarea
                        required
                        value={productData.description}
                        onChange={(e) => setProductData({...productData, description: e.target.value})}
                        rows={4}
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                        placeholder="Detailed product description..."
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Price (₹)</label>
                        <input
                          type="number"
                          required
                          min="0"
                          value={productData.price}
                          onChange={(e) => setProductData({...productData, price: e.target.value})}
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                          placeholder="0.00"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Stock Quantity</label>
                        <input
                          type="number"
                          required
                          min="0"
                          value={productData.stock}
                          onChange={(e) => setProductData({...productData, stock: e.target.value})}
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                          placeholder="0"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Category</label>
                        <select
                          value={productData.category}
                          onChange={(e) => setProductData({...productData, category: e.target.value})}
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        >
                          <option>Sofas & Loungers</option>
                          <option>Beds & Mattresses</option>
                          <option>Dining Sets</option>
                          <option>Storage & Cabinets</option>
                          <option>Lighting & Decor</option>
                        </select>
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-6">
                      <h3 className="text-sm font-semibold text-slate-900 mb-4">Dimensions (cm)</h3>
                      <div className="grid grid-cols-3 gap-6">
                        <div>
                          <input
                            type="number"
                            required
                            min="0"
                            value={productData.length}
                            onChange={(e) => setProductData({...productData, length: e.target.value})}
                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            placeholder="Length"
                          />
                        </div>
                        <div>
                          <input
                            type="number"
                            required
                            min="0"
                            value={productData.width}
                            onChange={(e) => setProductData({...productData, width: e.target.value})}
                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            placeholder="Width"
                          />
                        </div>
                        <div>
                          <input
                            type="number"
                            required
                            min="0"
                            value={productData.height}
                            onChange={(e) => setProductData({...productData, height: e.target.value})}
                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            placeholder="Height"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={productLoading}
                        className="flex items-center justify-center gap-2 px-8 py-4 bg-[#FF4D3D] text-white font-bold rounded-xl hover:bg-[#e6433e] transition-all disabled:opacity-70 disabled:cursor-not-allowed w-full md:w-auto"
                      >
                        {productLoading ? (
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            <Plus className="w-5 h-5" />
                            Publish Product
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                  </>
                )}
                </div>
              )}

              {/* Admin View */}
              {activeTab === "admin" && user?.role === "admin" && (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <h2 className="text-xl font-bold text-slate-900 mb-6">
                    Seller Verification
                  </h2>

                  {sellersLoading ? (
                    <div className="flex justify-center py-12">
                      <div className="w-8 h-8 border-4 border-blue-600/30 border-t-blue-600 rounded-full animate-spin" />
                    </div>
                  ) : sellers.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-200 text-sm text-slate-500">
                            <th className="py-4 font-medium">Name</th>
                            <th className="py-4 font-medium">Email</th>
                            <th className="py-4 font-medium">Joined</th>
                            <th className="py-4 font-medium">Status</th>
                            <th className="py-4 font-medium text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {sellers.map((seller) => (
                            <tr key={seller._id} className="text-sm">
                              <td className="py-4 font-medium text-slate-900">
                                {seller.name}
                              </td>
                              <td className="py-4 text-slate-500">
                                {seller.email}
                              </td>
                              <td className="py-4 text-slate-500">
                                {new Date(seller.createdAt).toLocaleDateString()}
                              </td>
                              <td className="py-4">
                                <span
                                  className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                                    seller.isVerified 
                                      ? "bg-green-100 text-green-800" 
                                      : "bg-yellow-100 text-yellow-800"
                                  }`}
                                >
                                  {seller.isVerified ? "Verified" : "Pending"}
                                </span>
                              </td>
                              <td className="py-4 text-right">
                                <button
                                  onClick={() => toggleSellerVerification(seller._id, seller.isVerified)}
                                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                    seller.isVerified
                                      ? "bg-red-50 text-red-600 hover:bg-red-100"
                                      : "bg-[#FF4D3D] text-white hover:bg-[#e64332]"
                                  }`}
                                >
                                  {seller.isVerified ? "Revoke" : "Approve"}
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-16 text-slate-500">
                      No sellers found.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
