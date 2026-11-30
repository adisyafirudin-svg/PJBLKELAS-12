"use client";

import React, { useState, useEffect } from "react";
import { DashboardLayoutShell } from "@/components/dashboard/DashboardLayoutShell";
import { Product } from "@/types/database";
import { fetchProducts } from "@/lib/dataStore";
import { useAuth } from "@/context/AuthContext";
import { useAffiliateTracking } from "@/context/AffiliateTrackingContext";
import { formatRupiah, calculateCommission } from "@/lib/utils";
import { 
  Link as LinkIcon, 
  Copy, 
  Check, 
  ExternalLink, 
  Search, 
  Sparkles, 
  Share2, 
  QrCode,
  SlidersHorizontal 
} from "lucide-react";

export default function AffiliateLinksPage() {
  const { user, affiliateData } = useAuth();
  const { createAffiliateUrl } = useAffiliateTracking();

  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string>("");
  const [channel, setChannel] = useState<string>("TikTok Live");
  const [copied, setCopied] = useState<boolean>(false);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const referralCode = affiliateData?.referral_code || "OOTD-ALYA99";

  useEffect(() => {
    fetchProducts().then((data) => {
      setProducts(data);
      if (data.length > 0) setSelectedProductId(data[0].id);
      setLoading(false);
    });
  }, []);

  const selectedProduct = products.find((p) => p.id === selectedProductId) || products[0];

  const origin = typeof window !== "undefined" ? window.location.origin : "https://ootdgrils.id";
  const generatedUrl = selectedProduct
    ? `${origin}/products/${selectedProduct.slug}?ref=${encodeURIComponent(referralCode)}&source=${encodeURIComponent(channel)}`
    : "";

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.marketplace_platform.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayoutShell role="affiliate">
      <div className="space-y-6 max-w-7xl mx-auto">
        
        {/* Header */}
        <div>
          <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-charcoal dark:text-white">
            Affiliate Link Generator
          </h1>
          <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-0.5">
            Pilih busana yang ingin kamu promosikan, buat tautan referral unik, dan bagikan ke media sosialmu.
          </p>
        </div>

        {/* Generator Box */}
        {selectedProduct && (
          <div className="bg-white dark:bg-[#1D171D] p-6 sm:p-8 rounded-3xl border border-softPink/25 shadow-sm space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Product Preview */}
              <div className="lg:col-span-5 flex items-center gap-4 p-4 rounded-2xl bg-cream dark:bg-[#140F14] border border-softPink/20">
                <img
                  src={selectedProduct.images[0]}
                  alt={selectedProduct.name}
                  className="w-20 h-24 rounded-xl object-cover shrink-0 shadow-sm"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-softPink/30 text-dustyRose font-semibold">
                    {selectedProduct.marketplace_platform}
                  </span>
                  <h4 className="font-bold text-xs sm:text-sm text-charcoal dark:text-white mt-1 truncate">
                    {selectedProduct.name}
                  </h4>
                  <p className="font-serif-luxury text-base font-bold text-dustyRose mt-0.5">
                    {formatRupiah(selectedProduct.discount_price || selectedProduct.price)}
                  </p>
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold">
                    Komisi Kamu: +{formatRupiah(calculateCommission(selectedProduct.discount_price || selectedProduct.price, selectedProduct.commission_rate))} ({selectedProduct.commission_rate}%)
                  </p>
                </div>
              </div>

              {/* Channel Selector */}
              <div className="lg:col-span-7 space-y-3">
                <label className="text-xs font-semibold text-charcoal dark:text-white block">
                  Kanal Target Promosi:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {["TikTok Live", "Shopee Live", "Instagram", "Facebook"].map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => setChannel(ch)}
                      className={`py-2 px-3 text-xs font-semibold rounded-xl border text-center transition-all ${
                        channel === ch
                          ? "border-dustyRose bg-dustyRose text-white shadow-sm"
                          : "border-softPink/30 bg-cream dark:bg-charcoal text-charcoal dark:text-cream hover:border-dustyRose"
                      }`}
                    >
                      {ch}
                    </button>
                  ))}
                </div>

                <div className="pt-2">
                  <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1.5">
                    Link Referral Siap Pakai:
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={generatedUrl}
                      className="flex-1 px-4 py-2.5 text-xs bg-cream dark:bg-[#140F14] border border-softPink/30 rounded-xl text-charcoal dark:text-cream focus:outline-none select-all font-mono"
                    />
                    <button
                      onClick={handleCopy}
                      className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 ${
                        copied
                          ? "bg-emerald-600 text-white"
                          : "bg-dustyRose hover:bg-softPink text-white hover:text-charcoal"
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4" /> Tersalin!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" /> Salin
                        </>
                      )}
                    </button>
                    <a
                      href={generatedUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl border border-softPink/30 hover:bg-softPink/20 text-charcoal/70 dark:text-cream/70"
                      title="Tes Tautan"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Product Catalog Selector Table */}
        <div className="bg-white dark:bg-[#1D171D] rounded-3xl border border-softPink/25 shadow-sm p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="font-serif-luxury text-xl font-bold text-charcoal dark:text-white">
              Pilih Produk untuk Dibuatkan Link
            </h3>

            <div className="relative max-w-xs w-full">
              <Search className="w-4 h-4 text-charcoal/40 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari dress, hijab, tas..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-cream dark:bg-[#140F14] border border-softPink/25 rounded-xl focus:outline-none focus:border-dustyRose"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-cream/60 dark:bg-[#140F14] border-b border-softPink/20 text-charcoal/60 dark:text-cream/60 uppercase tracking-wider font-semibold">
                  <th className="py-3 px-4">Produk</th>
                  <th className="py-3 px-4">Harga</th>
                  <th className="py-3 px-4">Potensi Komisi</th>
                  <th className="py-3 px-4">Platform</th>
                  <th className="py-3 px-4 text-right">Pilih</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-softPink/15">
                {filteredProducts.map((p) => {
                  const isSelected = p.id === selectedProductId;
                  const price = p.discount_price || p.price;
                  const comm = calculateCommission(price, p.commission_rate);
                  return (
                    <tr
                      key={p.id}
                      onClick={() => setSelectedProductId(p.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? "bg-softPink/15 font-semibold" : "hover:bg-softPink/5"
                      }`}
                    >
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img src={p.images[0]} alt="" className="w-10 h-12 rounded-lg object-cover" />
                          <span className="text-charcoal dark:text-white">{p.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-bold">{formatRupiah(price)}</td>
                      <td className="py-3 px-4 font-bold text-emerald-600 dark:text-emerald-400">
                        +{formatRupiah(comm)} ({p.commission_rate}%)
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded-md bg-softPink/20 text-dustyRose text-[10px]">
                          {p.marketplace_platform}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          className={`px-3 py-1 rounded-lg text-xs font-bold ${
                            isSelected ? "bg-dustyRose text-white" : "border border-softPink/40 text-dustyRose"
                          }`}
                        >
                          {isSelected ? "Terpilih" : "Pilih"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </DashboardLayoutShell>
  );
}
