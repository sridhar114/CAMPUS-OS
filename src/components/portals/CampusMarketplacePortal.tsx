import React, { useState } from 'react';
import { useCampusData } from '../../context/CampusDataContext';
import { ShoppingBag, Tag, PhoneCall, Plus, DollarSign, Search } from 'lucide-react';

export const CampusMarketplacePortal: React.FC = () => {
  const { marketplaceItems, addMarketplaceItem } = useCampusData();

  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('1500');
  const [category, setCategory] = useState<'Books' | 'Electronics' | 'Vehicles' | 'Stationery' | 'Other'>('Books');
  const [sellerName, setSellerName] = useState('Aarav Sharma');
  const [phone, setPhone] = useState('9876543210');

  const handleCreateListing = (e: React.FormEvent) => {
    e.preventDefault();
    addMarketplaceItem({
      title,
      price: Number(price) || 1000,
      category,
      sellerName,
      sellerPhone: phone,
      imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=300&q=80',
      description: 'Used during last semester. Perfect condition.',
    });
    setModalOpen(false);
    setTitle('');
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-800 via-orange-900 to-slate-900 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-amber-300">
            Peer-to-Peer Student Store
          </span>
          <h1 className="text-2xl font-bold tracking-tight mt-1">Campus Second-Hand Marketplace</h1>
          <p className="text-xs text-amber-100 mt-1">
            Buy and sell textbooks, scientific calculators, bicycles, laptops, and room furniture within campus safely.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2.5 rounded-2xl bg-amber-400 text-amber-950 font-bold text-xs hover:bg-amber-300 transition-all flex items-center gap-1.5 shadow-md"
        >
          <Plus className="w-4 h-4" /> Post Item for Sale
        </button>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {marketplaceItems.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-44 object-cover rounded-2xl border border-slate-200 dark:border-slate-700"
              />
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                  {item.category}
                </span>
                <span className="text-base font-extrabold text-amber-600 dark:text-amber-400">
                  ₹{item.price.toLocaleString()}
                </span>
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">{item.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-semibold">Seller: {item.sellerName}</span>
              <a
                href={`tel:${item.sellerPhone}`}
                className="px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 font-bold flex items-center gap-1 hover:opacity-90 transition-opacity"
              >
                <PhoneCall className="w-3.5 h-3.5" /> Call Seller
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* New Item Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 max-w-md w-full border border-slate-200 dark:border-slate-700 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Post Item on Marketplace</h3>
            <form onSubmit={handleCreateListing} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Item Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Casio FX-991EX Scientific Calculator"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
                  >
                    <option value="Books">Books</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Vehicles">Vehicles</option>
                    <option value="Stationery">Stationery</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 text-slate-950"
                >
                  Post Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
