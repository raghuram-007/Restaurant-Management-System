import { useEffect, useState } from "react";
import api from "../api/api";

export default function OrdersPage() {
  const [tables, setTables] = useState([]);
  const [menu, setMenu] = useState([]);
  const [orders, setOrders] = useState([]);

  const [form, setForm] = useState({
    table: "",
    item_ids: [],
  });

  const loadData = async () => {
    setTables((await api.get("/tables/")).data);
    setMenu((await api.get("/menu/")).data);
    setOrders((await api.get("/orders/")).data);
  };

  useEffect(() => { loadData(); }, []);

  const createOrder = async () => {
    await api.post("/orders/create/", form);
    loadData();
    // Clear form after submission
    setForm({ table: "", item_ids: [] });
  };

  const updateStatus = async (id, status) => {
    await api.put(`/orders/${id}/status/`, { status });
    loadData();
  };

  // Get status color and icon
  const getStatusInfo = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending':
        return { 
          color: 'bg-yellow-100 text-yellow-800 border-yellow-200', 
          icon: '⏳',
          badgeColor: 'bg-yellow-400'
        };
      case 'preparing':
        return { 
          color: 'bg-blue-100 text-blue-800 border-blue-200', 
          icon: '👨‍🍳',
          badgeColor: 'bg-blue-400'
        };
      case 'served':
        return { 
          color: 'bg-green-100 text-green-800 border-green-200', 
          icon: '✅',
          badgeColor: 'bg-green-400'
        };
      case 'completed':
        return { 
          color: 'bg-gray-100 text-gray-800 border-gray-200', 
          icon: '📦',
          badgeColor: 'bg-gray-400'
        };
      default:
        return { 
          color: 'bg-gray-100 text-gray-800 border-gray-200', 
          icon: '📝',
          badgeColor: 'bg-gray-400'
        };
    }
  };

  // Calculate order statistics
  const pendingOrders = orders.filter(o => o.status?.toLowerCase() === 'pending').length;
  const preparingOrders = orders.filter(o => o.status?.toLowerCase() === 'preparing').length;
  const totalRevenue = orders.reduce((sum, order) => sum + (order.total_price || 0), 0);

  // Format number with Indian Rupee symbol and proper formatting
  const formatRevenue = (amount) => {
    if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(1)}L`;
    } else if (amount >= 1000) {
      return `₹${(amount / 1000).toFixed(1)}K`;
    }
    return `₹${amount}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Order Management</h1>
          <p className="text-gray-600">Manage restaurant orders and track order status in real-time</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Total Orders</p>
                <p className="text-2xl font-bold text-gray-800">{orders.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-800">{pendingOrders}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Preparing</p>
                <p className="text-2xl font-bold text-gray-800">{preparingOrders}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-gray-600 truncate">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-800 truncate" title={`₹${totalRevenue}`}>
                  {formatRevenue(totalRevenue)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Create Order Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Create New Order</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Table</label>
              <select 
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 outline-none bg-white"
                value={form.table}
                onChange={(e) => setForm({ ...form, table: e.target.value })}
              >
                <option value="">Select Table</option>
                {tables.map((t) => (
                  <option key={t.id} value={t.id}>Table {t.table_number} ({t.capacity} people)</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Menu Items (Multiple)</label>
              <select 
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 outline-none bg-white h-32"
                multiple
                value={form.item_ids}
                onChange={(e) =>
                  setForm({ ...form, item_ids: [...e.target.selectedOptions].map(o => o.value) })
                }
              >
                {menu.map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.name} – ₹{i.price}
                  </option>
                ))}
              </select>
              <p className="text-sm text-gray-500 mt-1">Hold Ctrl/Cmd to select multiple items</p>
            </div>

            <div className="flex items-end">
              <button 
                onClick={createOrder} 
                disabled={!form.table || form.item_ids.length === 0}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 disabled:transform-none disabled:hover:shadow-md"
              >
                Place Order
              </button>
            </div>
          </div>
          
          {/* Selected Items Preview */}
          {form.item_ids.length > 0 && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm font-medium text-blue-800 mb-2">
                Selected Items ({form.item_ids.length}):
              </p>
              <div className="flex flex-wrap gap-2">
                {form.item_ids.map(itemId => {
                  const item = menu.find(m => m.id == itemId);
                  return item ? (
                    <span key={itemId} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
                      {item.name} (₹{item.price})
                    </span>
                  ) : null;
                })}
              </div>
            </div>
          )}
        </div>

        {/* Orders List */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800">All Orders</h2>
            <p className="text-gray-600 text-sm mt-1">{orders.length} orders found</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left py-4 px-6 font-semibold text-gray-700 uppercase tracking-wider">Order ID</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700 uppercase tracking-wider">Table</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700 uppercase tracking-wider">Total Amount</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700 uppercase tracking-wider">Status</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {orders.map((order) => {
                  const statusInfo = getStatusInfo(order.status);
                  return (
                    <tr 
                      key={order.id} 
                      className="hover:bg-gray-50 transition-colors duration-150 group"
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-semibold mr-3 group-hover:scale-110 transition-transform duration-200">
                            #
                          </div>
                          <span className="font-mono font-medium text-gray-800">ORD-{order.id}</span>
                        </div>
                      </td>
                      
                      <td className="py-4 px-6">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 border border-blue-200">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                          Table {tables.find(t => t.id == order.table)?.table_number}
                        </span>
                      </td>
                      
                      <td className="py-4 px-6">
                        <span className="text-lg font-bold text-gray-900">₹{order.total_price}</span>
                      </td>
                      
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${statusInfo.color}`}>
                          <span className="mr-2">{statusInfo.icon}</span>
                          {order.status || 'Pending'}
                        </span>
                      </td>
                      
                      <td className="py-4 px-6">
                        <div className="flex gap-2">
                          <button 
                            onClick={() => updateStatus(order.id, "preparing")}
                            className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white font-medium px-4 py-2 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 text-sm"
                          >
                            Preparing
                          </button>
                          <button 
                            onClick={() => updateStatus(order.id, "served")}
                            className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-medium px-4 py-2 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 text-sm"
                          >
                            Served
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {orders.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No orders yet</h3>
              <p className="text-gray-500">Create your first order using the form above</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}