"use client";

import React, { useState, useEffect } from "react";
import { DashboardLayoutShell } from "@/components/dashboard/DashboardLayoutShell";
import { Product, Category } from "@/types/database";
import { fetchProducts, fetchCategories, saveProduct, removeProduct } from "@/lib/dataStore";
import { formatRupiah } from "@/lib/utils";
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  ExternalLink, 
  Sparkles, 
  Check, 
  X,
  Image as ImageIcon
} from "lucide-react";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Modal Add / Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [prods, cats] = await Promise.all([fetchProducts(), fetchCategories()]);
    setProducts(prods);
    setCategories(cats);
    setLoading(false);
  };

  const handleOpenAdd = () => {
    setEditingProduct({
      name: "",
      category_id: categories[0]?.id || "",
      description: "",
      price: 250000,
      discount_price: 199000,
      commission_rate: 15,
      images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80"],
      sizes: ["S", "M", "L"],
      colors: ["Dusty Rose", "Cream"],
      marketplace_url: "https://vt.tiktok.com/ZSjX9xEXAMPLE/",
      marketplace_platform: "TikTok Shop",
      status: "active",
      stock: 100,
      is_featured: false,
      is_trending: true,
      is_new_arrival: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (prod: Product) => {
    setEditingProduct({ ...prod });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus produk ini dari katalog?")) {
      await removeProduct(id);
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const saved = await saveProduct(editingProduct);
    await loadData();
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.marketplace_platform.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayoutShell role="admin">
      <div className="space-y-6 max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-charcoal dark:text-white">
              Manajemen Produk & Komisi
            </h1>
            <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-0.5">
              Kelola katalog busana wanita, atur persentase komisi affiliate, dan tautan marketplace.
            </p>
          </div>

          <button
            onClick={handleOpenAdd}
            className="px-4 py-2.5 rounded-2xl bg-dustyRose hover:bg-softPink text-white hover:text-charcoal text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Produk Baru</span>
          </button>
        </div>

        {/* Filter Bar */}
        <div className="bg-white dark:bg-[#1D171D] p-4 rounded-3xl border border-softPink/25 shadow-sm flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-charcoal/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari berdasarkan nama produk atau platform..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-cream dark:bg-[#140F14] border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
            />
          </div>
          <span className="text-xs text-charcoal/60 dark:text-cream/60">
            Total: <strong className="text-dustyRose">{filtered.length}</strong> produk
          </span>
        </div>

        {/* Product Table */}
        <div className="bg-white dark:bg-[#1D171D] rounded-3xl border border-softPink/25 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-cream/60 dark:bg-[#140F14] border-b border-softPink/20 text-charcoal/60 dark:text-cream/60 uppercase tracking-wider font-semibold">
                  <th className="py-3.5 px-4">Produk</th>
                  <th className="py-3.5 px-4">Harga Normal</th>
                  <th className="py-3.5 px-4">Harga Diskon</th>
                  <th className="py-3.5 px-4">Komisi (%)</th>
                  <th className="py-3.5 px-4">Platform</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-softPink/15">
                {filtered.map((prod) => (
                  <tr key={prod.id} className="hover:bg-softPink/5 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={prod.images[0]}
                          alt={prod.name}
                          className="w-12 h-14 rounded-xl object-cover shrink-0"
                        />
                        <div className="max-w-[220px]">
                          <p className="font-bold text-charcoal dark:text-white line-clamp-1">{prod.name}</p>
                          <span className="text-[10px] text-charcoal/50 dark:text-cream/50">Stok: {prod.stock} unit</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-medium">{formatRupiah(prod.price)}</td>
                    <td className="py-3 px-4 font-bold text-dustyRose">
                      {prod.discount_price ? formatRupiah(prod.discount_price) : "-"}
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-bold">
                        {prod.commission_rate}%
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-md bg-softPink/20 text-dustyRose font-medium">
                        {prod.marketplace_platform}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded-full font-medium ${
                        prod.status === 'active' 
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'bg-charcoal/10 text-charcoal/60'
                      }`}>
                        {prod.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenEdit(prod)}
                          className="p-1.5 rounded-lg hover:bg-softPink/20 text-charcoal/70 dark:text-cream/70 hover:text-dustyRose"
                          title="Edit Produk"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(prod.id)}
                          className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"
                          title="Hapus Produk"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal Add / Edit Product */}
        {isModalOpen && editingProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="bg-white dark:bg-[#1D171D] w-full max-w-2xl rounded-3xl p-6 sm:p-8 shadow-2xl border border-softPink/30 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-4 border-b border-softPink/20 mb-6">
                <h3 className="font-serif-luxury text-2xl font-bold">
                  {editingProduct.id ? "Edit Produk Fashion" : "Tambah Produk Fashion Baru"}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="p-1 text-charcoal/50 hover:text-charcoal">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold block mb-1">Nama Produk:</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.name || ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold block mb-1">Kategori:</label>
                    <select
                      value={editingProduct.category_id || ""}
                      onChange={(e) => setEditingProduct({ ...editingProduct, category_id: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold block mb-1">Platform Marketplace:</label>
                    <select
                      value={editingProduct.marketplace_platform || "TikTok Shop"}
                      onChange={(e) => setEditingProduct({ ...editingProduct, marketplace_platform: e.target.value as any })}
                      className="w-full px-3.5 py-2 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                    >
                      <option value="TikTok Shop">TikTok Shop</option>
                      <option value="Shopee">Shopee</option>
                      <option value="Tokopedia">Tokopedia</option>
                      <option value="Lazada">Lazada</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs font-semibold block mb-1">Harga Normal (IDR):</label>
                    <input
                      type="number"
                      required
                      value={editingProduct.price || 0}
                      onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                      className="w-full px-3.5 py-2 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold block mb-1">Harga Diskon (IDR):</label>
                    <input
                      type="number"
                      value={editingProduct.discount_price || 0}
                      onChange={(e) => setEditingProduct({ ...editingProduct, discount_price: Number(e.target.value) })}
                      className="w-full px-3.5 py-2 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold block mb-1">Komisi Affiliate (%):</label>
                    <input
                      type="number"
                      step="0.5"
                      required
                      value={editingProduct.commission_rate || 10}
                      onChange={(e) => setEditingProduct({ ...editingProduct, commission_rate: Number(e.target.value) })}
                      className="w-full px-3.5 py-2 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold block mb-1">Tautan Produk di Marketplace:</label>
                  <input
                    type="url"
                    required
                    value={editingProduct.marketplace_url || ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, marketplace_url: e.target.value })}
                    placeholder="https://vt.tiktok.com/..."
                    className="w-full px-3.5 py-2 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold block mb-1">URL Foto Produk:</label>
                  <input
                    type="url"
                    required
                    value={editingProduct.images?.[0] || ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, images: [e.target.value] })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3.5 py-2 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold block mb-1">Deskripsi Produk:</label>
                  <textarea
                    rows={3}
                    value={editingProduct.description || ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-softPink/20">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold rounded-xl border border-softPink/40 hover:bg-softPink/10"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 text-xs font-semibold rounded-xl bg-dustyRose text-white hover:bg-softPink hover:text-charcoal transition-colors"
                  >
                    Simpan Produk
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </DashboardLayoutShell>
  );
}
