"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Star, Share2, ExternalLink, Sparkles } from "lucide-react";
import { Product } from "@/types/database";
import { formatRupiah, calculateCommission } from "@/lib/utils";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import { ShareAffiliateModal } from "./ShareAffiliateModal";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { user, affiliateData } = useAuth();
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  const isFavorited = isInWishlist(product.id);
  const displayPrice = product.discount_price || product.price;
  const commAmount = calculateCommission(displayPrice, product.commission_rate);

  return (
    <>
      <div className="group relative bg-white dark:bg-[#201A20] rounded-2xl overflow-hidden border border-softPink/20 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
        
        {/* Product Image Area */}
        <div className="relative aspect-[3/4] overflow-hidden bg-cream-200 dark:bg-charcoal-700">
          <Link href={`/products/${product.slug}`} className="block w-full h-full">
            <img
              src={product.images[0] || "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80"}
              alt={product.name}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
          </Link>

          {/* Badges Overlay */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
            {product.discount_price && (
              <span className="px-2.5 py-1 text-[11px] font-bold rounded-full bg-charcoal text-white tracking-wide shadow-sm">
                Hemat {Math.round(((product.price - product.discount_price) / product.price) * 100)}%
              </span>
            )}
            {product.is_trending && (
              <span className="px-2.5 py-1 text-[11px] font-semibold rounded-full bg-dustyRose text-white tracking-wide shadow-sm flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Trending
              </span>
            )}
            {product.is_new_arrival && (
              <span className="px-2.5 py-1 text-[11px] font-semibold rounded-full bg-softPink text-charcoal tracking-wide shadow-sm">
                New Arrival
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={() => toggleWishlist(product.id)}
            aria-label="Tambah ke Wishlist"
            className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all z-10 ${
              isFavorited
                ? "bg-dustyRose text-white shadow-md shadow-dustyRose/30"
                : "bg-white/80 dark:bg-black/40 text-charcoal dark:text-white hover:text-dustyRose"
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorited ? "fill-current" : ""}`} />
          </button>

          {/* Affiliate Commission Overlay Pill (Prominently shown for potential and approved affiliates) */}
          <div className="absolute bottom-3 left-3 right-3 z-10">
            <div className="px-3 py-1.5 rounded-xl bg-white/95 dark:bg-[#1E181E]/95 backdrop-blur-md border border-softPink/30 flex items-center justify-between text-xs shadow-sm">
              <span className="text-[10px] uppercase font-bold text-dustyRose tracking-wider">
                Komisi Affiliate ({product.commission_rate}%):
              </span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                {formatRupiah(commAmount)}
              </span>
            </div>
          </div>
        </div>

        {/* Product Details Content */}
        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
          <div>
            {/* Rating and Marketplace Source */}
            <div className="flex items-center justify-between text-xs text-charcoal/60 dark:text-cream/60 mb-1.5">
              <div className="flex items-center gap-1 text-amber-500 font-semibold">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>{product.rating}</span>
                <span className="text-[11px] text-charcoal/40 dark:text-cream/40">({product.reviews_count})</span>
              </div>
              <span className="text-[11px] px-2 py-0.5 rounded-md bg-softPink/20 text-dustyRose font-medium">
                {product.marketplace_platform}
              </span>
            </div>

            {/* Product Name */}
            <Link href={`/products/${product.slug}`} className="block group-hover:text-dustyRose transition-colors">
              <h3 className="font-serif-luxury text-base sm:text-lg font-semibold text-charcoal dark:text-white leading-snug line-clamp-2">
                {product.name}
              </h3>
            </Link>
          </div>

          <div className="mt-4 pt-3 border-t border-softPink/15">
            {/* Price section */}
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-base sm:text-lg font-bold text-charcoal dark:text-white font-sans">
                {formatRupiah(displayPrice)}
              </span>
              {product.discount_price && (
                <span className="text-xs line-through text-charcoal/40 dark:text-cream/40">
                  {formatRupiah(product.price)}
                </span>
              )}
            </div>

            {/* Action buttons */}
            <div className="grid grid-cols-2 gap-2">
              <Link
                href={`/products/${product.slug}`}
                className="py-2 text-center text-xs font-semibold rounded-xl bg-charcoal dark:bg-white text-white dark:text-charcoal hover:bg-dustyRose dark:hover:bg-softPink dark:hover:text-charcoal transition-colors flex items-center justify-center gap-1"
              >
                Detail
              </Link>

              <button
                onClick={() => setIsShareModalOpen(true)}
                className="py-2 text-center text-xs font-semibold rounded-xl border border-dustyRose text-dustyRose hover:bg-dustyRose hover:text-white transition-colors flex items-center justify-center gap-1"
              >
                <Share2 className="w-3.5 h-3.5" />
                Share Link
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Share / Generate Affiliate Link Modal */}
      {isShareModalOpen && (
        <ShareAffiliateModal
          product={product}
          isOpen={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
        />
      )}
    </>
  );
}
