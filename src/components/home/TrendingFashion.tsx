"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Product } from "@/types/database";
import { fetchProducts } from "@/lib/dataStore";
import { ProductCard } from "@/components/products/ProductCard";
import { ArrowRight, Flame, Sparkles } from "lucide-react";

export function TrendingFashion() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts().then((data) => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  const featured = products.filter((p) => p.is_featured);
  const trending = products.filter((p) => p.is_trending);

  return (
    <section className="py-20 bg-white dark:bg-[#1C161C] border-t border-b border-softPink/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-softPink/20 text-dustyRose text-xs font-semibold uppercase tracking-wider mb-3">
            <Flame className="w-4 h-4 fill-current" />
            <span>Koleksi Terpopuler</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal dark:text-white leading-tight">
            Trending & Best Seller Pekan Ini
          </h2>
          <p className="mt-3 text-sm text-charcoal/60 dark:text-cream/60 leading-relaxed">
            Busana wanita dengan rasio konversi tertinggi di TikTok Shop & Shopee. Bagikan link referral-mu dan dapatkan komisi instan.
          </p>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse bg-softPink/10 rounded-2xl aspect-[3/4]" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {trending.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* View all button */}
        <div className="mt-12 text-center">
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-charcoal dark:border-white text-charcoal dark:text-white hover:bg-charcoal hover:text-white dark:hover:bg-white dark:hover:text-charcoal text-xs tracking-widest uppercase font-semibold transition-all"
          >
            <span>JELAJAHI LEBIH BANYAK OUTFIT</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}
