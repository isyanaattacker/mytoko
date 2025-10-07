import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Plus, CreditCard as Edit2, Trash2, Save, LogOut } from 'lucide-react';
import { Product } from '../types';

interface AdminPageProps {
  onClose: () => void;
}

export const AdminPage = ({ onClose }: AdminPageProps) => {
  const { products, categories, storeSettings, updateProduct, deleteProduct, addProduct, updateStoreSettings, logout, isDarkMode } = useStore();
  const [activeTab, setActiveTab] = useState<'products' | 'settings'>('products');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 0,
    imageUrl: '',
    categoryId: categories[0]?.id || '',
    emoji: '✨',
  });

  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [settingsData, setSettingsData] = useState(storeSettings);

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      imageUrl: product.imageUrl,
      categoryId: product.categoryId,
      emoji: product.emoji,
    });
    setPreviewUrl(product.imageUrl);
  };

  const handleSave = () => {
    if (editingProduct) {
      updateProduct(editingProduct.id, formData);
      setEditingProduct(null);
    } else if (isAddingProduct) {
      addProduct(formData);
      setIsAddingProduct(false);
    }
    resetForm();
  };

  const handleDelete = (id: string) => {
    if (confirm('Yakin mau hapus produk ini?')) {
      deleteProduct(id);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: 0,
      imageUrl: '',
      categoryId: categories[0]?.id || '',
      emoji: '✨',
    });
    setPreviewUrl('');
  };

  const handleAddNew = () => {
    setIsAddingProduct(true);
    setEditingProduct(null);
    resetForm();
  };

  const handleSaveSettings = () => {
    updateStoreSettings(settingsData);
    alert('Settings updated successfully! ✨');
  };

  const handleLogout = () => {
    logout();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

        <div
          className={`relative w-full max-w-6xl rounded-2xl shadow-2xl ${
            isDarkMode ? 'bg-slate-900 border border-slate-800' : 'bg-white'
          }`}
        >
          <div
            className={`flex items-center justify-between p-6 border-b ${
              isDarkMode ? 'border-slate-800' : 'border-purple-200'
            }`}
          >
            <h2
              className={`text-2xl font-bold ${
                isDarkMode ? 'text-white' : 'text-slate-800'
              }`}
            >
              Admin Panel 🛠️
            </h2>
            <div className="flex gap-2">
              <button
                onClick={handleLogout}
                className="p-2 rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors"
              >
                <LogOut size={20} />
              </button>
              <button
                onClick={onClose}
                className={`p-2 rounded-full transition-colors ${
                  isDarkMode
                    ? 'bg-slate-800 text-white hover:bg-slate-700'
                    : 'bg-purple-100 text-purple-600 hover:bg-purple-200'
                }`}
              >
                <X size={20} />
              </button>
            </div>
          </div>

          <div className="p-6">
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setActiveTab('products')}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  activeTab === 'products'
                    ? 'bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white'
                    : isDarkMode
                    ? 'bg-slate-800 text-slate-300'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                Products
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  activeTab === 'settings'
                    ? 'bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white'
                    : isDarkMode
                    ? 'bg-slate-800 text-slate-300'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                Store Settings
              </button>
            </div>

            {activeTab === 'products' ? (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3
                    className={`text-xl font-bold ${
                      isDarkMode ? 'text-white' : 'text-slate-800'
                    }`}
                  >
                    Manage Products
                  </h3>
                  <button
                    onClick={handleAddNew}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:shadow-lg transition-all"
                  >
                    <Plus size={20} />
                    Add Product
                  </button>
                </div>

                {(editingProduct || isAddingProduct) && (
                  <div
                    className={`p-6 rounded-xl border ${
                      isDarkMode
                        ? 'bg-slate-800 border-slate-700'
                        : 'bg-purple-50 border-purple-200'
                    }`}
                  >
                    <h4
                      className={`text-lg font-bold mb-4 ${
                        isDarkMode ? 'text-white' : 'text-slate-800'
                      }`}
                    >
                      {editingProduct ? 'Edit Product' : 'Add New Product'}
                    </h4>

                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Product Name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className={`px-4 py-2 rounded-lg border ${
                          isDarkMode
                            ? 'bg-slate-900 text-white border-slate-700'
                            : 'bg-white border-purple-200'
                        }`}
                      />
                      <input
                        type="text"
                        placeholder="Emoji (e.g., 🎬)"
                        value={formData.emoji}
                        onChange={(e) =>
                          setFormData({ ...formData, emoji: e.target.value })
                        }
                        className={`px-4 py-2 rounded-lg border ${
                          isDarkMode
                            ? 'bg-slate-900 text-white border-slate-700'
                            : 'bg-white border-purple-200'
                        }`}
                      />
                      <input
                        type="number"
                        placeholder="Price"
                        value={formData.price}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            price: Number(e.target.value),
                          })
                        }
                        className={`px-4 py-2 rounded-lg border ${
                          isDarkMode
                            ? 'bg-slate-900 text-white border-slate-700'
                            : 'bg-white border-purple-200'
                        }`}
                      />
                      <select
                        value={formData.categoryId}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            categoryId: e.target.value,
                          })
                        }
                        className={`px-4 py-2 rounded-lg border ${
                          isDarkMode
                            ? 'bg-slate-900 text-white border-slate-700'
                            : 'bg-white border-purple-200'
                        }`}
                      >
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.name} {cat.emoji}
                          </option>
                        ))}
                      </select>

                      {/* Upload Gambar Lokal */}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              setFormData({
                                ...formData,
                                imageUrl: reader.result as string,
                              });
                              setPreviewUrl(reader.result as string);
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                        className={`col-span-2 px-4 py-2 rounded-lg border cursor-pointer ${
                          isDarkMode
                            ? 'bg-slate-900 text-white border-slate-700'
                            : 'bg-white border-purple-200'
                        }`}
                      />

                      {(previewUrl || formData.imageUrl) && (
                        <div className="col-span-2 mt-2 flex justify-center">
                          <img
                            src={previewUrl || formData.imageUrl}
                            alt="Preview"
                            className="w-32 h-32 object-cover rounded-lg border"
                          />
                        </div>
                      )}

                      <textarea
                        placeholder="Description"
                        value={formData.description}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            description: e.target.value,
                          })
                        }
                        className={`col-span-2 px-4 py-2 rounded-lg border ${
                          isDarkMode
                            ? 'bg-slate-900 text-white border-slate-700'
                            : 'bg-white border-purple-200'
                        }`}
                        rows={3}
                      />
                    </div>

                    <div className="flex gap-3 mt-4">
                      <button
                        onClick={handleSave}
                        className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:shadow-lg transition-all"
                      >
                        <Save size={20} />
                        Save
                      </button>
                      <button
                        onClick={() => {
                          setEditingProduct(null);
                          setIsAddingProduct(false);
                          resetForm();
                        }}
                        className={`px-6 py-2 rounded-full ${
                          isDarkMode
                            ? 'bg-slate-700 text-white'
                            : 'bg-gray-300 text-gray-700'
                        }`}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {/* List Product */}
                <div className="grid gap-4 max-h-96 overflow-y-auto">
                  {products.map((product) => (
                    <div
                      key={product.id}
                      className={`flex items-center gap-4 p-4 rounded-xl border ${
                        isDarkMode
                          ? 'bg-slate-800 border-slate-700'
                          : 'bg-white border-purple-200'
                      }`}
                    >
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4
                          className={`font-bold ${
                            isDarkMode ? 'text-white' : 'text-slate-800'
                          }`}
                        >
                          {product.emoji} {product.name}
                        </h4>
                        <p
                          className={`text-sm ${
                            isDarkMode
                              ? 'text-slate-400'
                              : 'text-slate-600'
                          }`}
                        >
                          Rp {product.price.toLocaleString()}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(product)}
                          className="p-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="p-2 rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* === SETTINGS === */
              <div className="space-y-6">
                <h3
                  className={`text-xl font-bold ${
                    isDarkMode ? 'text-white' : 'text-slate-800'
                  }`}
                >
                  Store Settings
                </h3>

                {/* Input Settings */}
                <div className="space-y-4">
                  <div>
                    <label
                      className={`block text-sm font-semibold mb-2 ${
                        isDarkMode ? 'text-slate-300' : 'text-slate-700'
                      }`}
                    >
                      Store Name
                    </label>
                    <input
                      type="text"
                      value={settingsData.storeName}
                      onChange={(e) =>
                        setSettingsData({
                          ...settingsData,
                          storeName: e.target.value,
                        })
                      }
                      className={`w-full px-4 py-2 rounded-lg border ${
                        isDarkMode
                          ? 'bg-slate-800 text-white border-slate-700'
                          : 'bg-white border-purple-200'
                      }`}
                    />
                  </div>

                  {/* Tagline */}
                  <div>
                    <label
                      className={`block text-sm font-semibold mb-2 ${
                        isDarkMode ? 'text-slate-300' : 'text-slate-700'
                      }`}
                    >
                      Tagline
                    </label>
                    <input
                      type="text"
                      value={settingsData.tagline}
                      onChange={(e) =>
                        setSettingsData({
                          ...settingsData,
                          tagline: e.target.value,
                        })
                      }
                      className={`w-full px-4 py-2 rounded-lg border ${
                        isDarkMode
                          ? 'bg-slate-800 text-white border-slate-700'
                          : 'bg-white border-purple-200'
                      }`}
                    />
                  </div>

                  {/* WhatsApp */}
                  <div>
                    <label
                      className={`block text-sm font-semibold mb-2 ${
                        isDarkMode ? 'text-slate-300' : 'text-slate-700'
                      }`}
                    >
                      WhatsApp Number (e.g. 6281234567890)
                    </label>
                    <input
                      type="text"
                      value={settingsData.whatsappNumber}
                      onChange={(e) =>
                        setSettingsData({
                          ...settingsData,
                          whatsappNumber: e.target.value,
                        })
                      }
                      className={`w-full px-4 py-2 rounded-lg border ${
                        isDarkMode
                          ? 'bg-slate-800 text-white border-slate-700'
                          : 'bg-white border-purple-200'
                      }`}
                    />
                  </div>

                  <button
                    onClick={handleSaveSettings}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:shadow-lg transition-all"
                  >
                    <Save size={20} />
                    Save Settings
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
