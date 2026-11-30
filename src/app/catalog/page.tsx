"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Product, Category } from "@/types/database";
import { fetchProducts, fetchCategories } from "@/lib/dataStore";
import { ProductCard } from "@/components/products/ProductCard";
import { useWishlist } from "@/context/WishlistContext";
import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  Heart,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X
} from "lucide-react";

function CatalogContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const sortParam = searchParams.get("sort");
  const wishlistParam = searchParams.get("wishlist") === "true";

  const { isInWishlist } = useWishlist();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || "all");
  const [sortBy, setSortBy] = useState<string>(sortParam || "featured");
  const [maxPrice, setMaxPrice] = useState<number>(600000);
  const [onlyWishlist, setOnlyWishlist] = useState<boolean>(wishlistParam);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    Promise.all([fetchProducts(), fetchCategories()]).then(([prods, cats]) => {
      setProducts(prods);
      setCategories(cats);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (categoryParam) setSelectedCategory(categoryParam);
  }, [categoryParam]);

  useEffect(() => {
    if (wishlistParam) setOnlyWishlist(true);
  }, [wishlistParam]);

  // Filtering & Sorting Logic
  const filteredProducts = useMemo(() => {
    return products.filter((prod) => {
      // Search
      const matchSearch =
        prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prod.description.toLowerCase().includes(searchQuery.toLowerCase());

      // Category
      const matchCategory =
        selectedCategory === "all" ||
        prod.category_id === selectedCategory ||
        categories.find((c) => c.slug === selectedCategory)?.id === prod.category_id;

      // Price
      const displayPrice = prod.discount_price || prod.price;
      const matchPrice = displayPrice <= maxPrice;

      // Wishlist
      const matchWishlist = !onlyWishlist || isInWishlist(prod.id);

      return matchSearch && matchCategory && matchPrice && matchWishlist;
    }).sort((a, b) => {
      const priceA = a.discount_price || a.price;
      const priceB = b.discount_price || b.price;

      if (sortBy === "price_asc") return priceA - priceB;
      if (sortBy === "price_desc") return priceB - priceA;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "commission") return b.commission_rate - a.commission_rate;
      if (sortBy === "trending") return (b.is_trending ? 1 : 0) - (a.is_trending ? 1 : 0);
      return (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0);
    });
  }, [products, categories, searchQuery, selectedCategory, maxPrice, onlyWishlist, sortBy, isInWishlist]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="pt-28 pb-20 bg-cream dark:bg-[#181418] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Catalog Banner Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-semibold tracking-widest uppercase text-dustyRose font-sans">
            Koleksi Fashion Wanita
          </span>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal dark:text-white mt-1">
            Katalog Produk & Komisi
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-charcoal/60 dark:text-cream/60">
            Pilih busana terbaik, dapatkan link referral affiliate, dan raih komisi hingga 20% setiap penjualan.
          </p>
        </div>

        {/* Search & Main Controls Bar */}
        <div className="bg-white dark:bg-[#201A20] p-4 rounded-3xl border border-softPink/25 shadow-sm mb-8 space-y-4">

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">

            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-charcoal/40 dark:text-cream/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari dress, atasan, hijab, kulot..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-cream dark:bg-[#181418] border border-softPink/30 rounded-2xl text-charcoal dark:text-white placeholder-charcoal/40 dark:placeholder-cream/40 focus:outline-none focus:border-dustyRose"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/40 hover:text-charcoal"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sorting */}
            <div className="md:col-span-4 flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4 text-dustyRose shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2.5 text-xs sm:text-sm bg-cream dark:bg-[#181418] border border-softPink/30 rounded-2xl text-charcoal dark:text-white focus:outline-none focus:border-dustyRose"
              >
                <option value="featured">Pilihan Editor (Featured)</option>
                <option value="trending">Paling Trending</option>
                <option value="commission">Komisi Tertinggi (%)</option>
                <option value="price_asc">Harga: Terendah ke Tertinggi</option>
                <option value="price_desc">Harga: Tertinggi ke Terendah</option>
                <option value="rating">Rating Tertinggi</option>
              </select>
            </div>

            {/* Wishlist filter toggle */}
            <div className="md:col-span-3 flex justify-end">
              <button
                onClick={() => {
                  setOnlyWishlist(!onlyWishlist);
                  setCurrentPage(1);
                }}
                className={`w-full py-2.5 px-4 rounded-2xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${onlyWishlist
                    ? "bg-dustyRose text-white shadow-md shadow-dustyRose/30"
                    : "bg-cream dark:bg-[#181418] border border-softPink/30 text-charcoal dark:text-cream hover:border-dustyRose"
                  }`}
              >
                <Heart className={`w-4 h-4 ${onlyWishlist ? "fill-current" : ""}`} />
                <span>{onlyWishlist ? "Tampilkan Semua" : "Hanya Wishlist"}</span>
              </button>
            </div>

          </div>

          {/* Category Chips Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={() => {
                setSelectedCategory("all");
                setCurrentPage(1);
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${selectedCategory === "all"
                  ? "bg-charcoal dark:bg-white text-white dark:text-charcoal shadow-sm"
                  : "bg-cream dark:bg-[#181418] text-charcoal/70 dark:text-cream/70 hover:text-dustyRose"
                }`}
            >
              Semua Kategori
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.slug);
                  setCurrentPage(1);
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${selectedCategory === cat.slug || selectedCategory === cat.id
                    ? "bg-dustyRose text-white shadow-sm"
                    : "bg-cream dark:bg-[#181418] text-charcoal/70 dark:text-cream/70 hover:text-dustyRose"
                  }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

        </div>

        {/* Catalog Results Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="animate-pulse bg-softPink/10 rounded-2xl aspect-[3/4]" />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-[#201A20] rounded-3xl border border-softPink/25 p-8 max-w-md mx-auto">
            <Sparkles className="w-10 h-10 text-dustyRose mx-auto mb-3 opacity-60" />
            <h3 className="font-serif-luxury text-xl font-bold text-charcoal dark:text-white">
              Tidak Ada Produk Ditemukan
            </h3>
            <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-1 mb-6">
              Coba sesuaikan kata kunci pencarian atau reset filter kategori.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
                setOnlyWishlist(false);
              }}
              className="px-6 py-2 rounded-full bg-dustyRose text-white text-xs font-semibold"
            >
              Reset Semua Filter
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="mt-14 flex items-center justify-center gap-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-xl bg-white dark:bg-[#201A20] border border-softPink/30 text-charcoal dark:text-white disabled:opacity-40 hover:bg-softPink/20 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`w-9 h-9 rounded-xl text-xs font-bold transition-all ${currentPage === i + 1
                        ? "bg-dustyRose text-white shadow-md shadow-dustyRose/30"
                        : "bg-white dark:bg-[#201A20] border border-softPink/30 text-charcoal dark:text-cream hover:bg-softPink/20"
                      }`}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-xl bg-white dark:bg-[#201A20] border border-softPink/30 text-charcoal dark:text-white disabled:opacity-40 hover:bg-softPink/20 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={
      <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 text-center">
        <div className="w-10 h-10 rounded-full border-4 border-dustyRose border-t-transparent animate-spin mx-auto mb-3" />
        <p className="text-xs text-charcoal/60">Memuat katalog...</p>
      </div>
    }>
      <CatalogContent />
    </Suspense>
  );
}
