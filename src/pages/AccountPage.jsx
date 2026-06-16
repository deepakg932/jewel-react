
import React, { useState } from 'react';
import { User, Package, Heart, MapPin, CreditCard, Settings, LogOut, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const AccountPage = () => {
  const [activeTab, setActiveTab] = useState('orders');

  const tabs = [
    { id: 'orders', label: 'Orders', icon: <Package className="w-4 h-4" /> },
    { id: 'wishlist', label: 'Wishlist', icon: <Heart className="w-4 h-4" /> },
    { id: 'addresses', label: 'Addresses', icon: <MapPin className="w-4 h-4" /> },
    { id: 'payment', label: 'Payment Methods', icon: <CreditCard className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  const orders = [
    { id: '#JR-2024-001', date: 'Dec 15, 2024', total: 2999, status: 'Delivered', items: 1 },
    { id: '#JR-2024-002', date: 'Dec 10, 2024', total: 4999, status: 'Processing', items: 1 },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-b from-background to-silk py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <User className="w-8 h-8 text-primary" />
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-primary">My Account</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-4 shadow-lg">
              <div className="text-center mb-4">
                <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <User className="w-10 h-10 text-primary" />
                </div>
                <h3 className="font-semibold text-primary">Sarah Johnson</h3>
                <p className="text-sm text-muted-foreground">sarah@email.com</p>
              </div>
              <div className="border-t pt-4 space-y-1">
                {tabs.map(tab => (
                  <button 
                    key={tab.id} 
                    onClick={() => setActiveTab(tab.id)} 
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition ${activeTab === tab.id ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}
                  >
                    <div className="flex items-center gap-2">
                      {tab.icon}
                      <span>{tab.label}</span>
                    </div>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ))}
                <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-100 text-red-500">
                  <div className="flex items-center gap-2">
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              {activeTab === 'orders' && (
                <div>
                  <h2 className="font-serif text-xl font-bold text-primary mb-4">Order History</h2>
                  {orders.length === 0 ? (
                    <p className="text-muted-foreground">No orders yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {orders.map(order => (
                        <div key={order.id} className="border rounded-lg p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-semibold text-primary">{order.id}</p>
                              <p className="text-sm text-muted-foreground">{order.date}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-primary">${order.total.toLocaleString()}</p>
                              <span className={`text-xs px-2 py-1 rounded-full ${order.status === 'Delivered' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                                {order.status}
                              </span>
                            </div>
                          </div>
                          <div className="mt-3 flex justify-between items-center">
                            <p className="text-sm text-muted-foreground">{order.items} item(s)</p>
                            <button className="text-accent text-sm hover:text-primary">View Details</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
              
              {activeTab === 'wishlist' && (
                <div>
                  <h2 className="font-serif text-xl font-bold text-primary mb-4">Wishlist</h2>
                  <p className="text-muted-foreground">
                    Your wishlist is empty. <Link to="/collection/all" className="text-accent hover:text-primary">Start shopping →</Link>
                  </p>
                </div>
              )}
              
              {activeTab === 'addresses' && (
                <div>
                  <h2 className="font-serif text-xl font-bold text-primary mb-4">Saved Addresses</h2>
                  <div className="border rounded-lg p-4 mb-3">
                    <p className="font-semibold">Default Address</p>
                    <p>
                      Sarah Johnson<br />
                      123 Main St<br />
                      New York, NY 10001<br />
                      United States<br />
                      Phone: +1 234 567 8900
                    </p>
                    <button className="text-accent text-sm mt-2">Edit</button>
                  </div>
                  <button className="text-accent text-sm">+ Add New Address</button>
                </div>
              )}
              
              {activeTab === 'payment' && (
                <div>
                  <h2 className="font-serif text-xl font-bold text-primary mb-4">Payment Methods</h2>
                  <div className="border rounded-lg p-4 mb-3">
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-8 h-8" />
                      <div>
                        <p className="font-semibold">Visa ending in 4242</p>
                        <p className="text-sm text-muted-foreground">Expires 12/2025</p>
                      </div>
                    </div>
                  </div>
                  <button className="text-accent text-sm">+ Add Payment Method</button>
                </div>
              )}
              
              {activeTab === 'settings' && (
                <div>
                  <h2 className="font-serif text-xl font-bold text-primary mb-4">Account Settings</h2>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Name</label>
                      <input type="text" defaultValue="Sarah Johnson" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Email</label>
                      <input type="email" defaultValue="sarah@email.com" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Phone</label>
                      <input type="tel" defaultValue="+1 234 567 8900" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                    </div>
                    <button type="submit" className="bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary/90">Save Changes</button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AccountPage;