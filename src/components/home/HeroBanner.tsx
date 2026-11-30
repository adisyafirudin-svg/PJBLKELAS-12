"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, TrendingUp } from "lucide-react";

export function HeroBanner() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#F7E7E9] via-[#FCEFF1] to-cream dark:from-[#231A21] dark:via-[#1D171E] dark:to-[#181418] pt-24 pb-16">
      
      {/* Decorative luxury background shapes */}
      <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-softPink/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-dustyRose/15 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Model Showcase (Matching Image 1 left duo) */}
          <div className="hidden lg:flex lg:col-span-3 flex-col items-center relative group">
            <div className="relative w-full aspect-[9/14] rounded-3xl overflow-hidden shadow-2xl border border-white/60 dark:border-white/10 group-hover:scale-[1.02] transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=900&auto=format&fit=crop&q=85"
                alt="OOTDGrils Evening Gown"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] tracking-widest uppercase font-semibold text-softPink">Koleksi Gaun</span>
                <p className="text-sm font-serif-luxury font-medium">Pleated Evening Gown</p>
                <span className="text-xs text-cream/90 font-bold">Komisi 15%</span>
              </div>
            </div>
          </div>

          {/* Center Hero Content */}
          <div className="col-span-1 lg:col-span-6 text-center flex flex-col items-center px-4">
            
            {/* Top pill badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 dark:bg-charcoal/80 border border-softPink/40 shadow-sm mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4 text-dustyRose" />
              <span className="text-xs font-semibold text-charcoal dark:text-cream tracking-wide">
                Women's Fashion Affiliate Platform #1
              </span>
            </div>

            {/* Sub-label */}
            <span className="text-xs sm:text-sm tracking-[0.35em] uppercase text-charcoal/70 dark:text-cream/70 font-medium mb-3">
              C O L L E C T I O N &nbsp; 2 0 2 6
            </span>

            {/* Large Luxury Serif Title */}
            <h1 className="font-serif-luxury text-5xl sm:text-6xl md:text-7xl font-normal text-charcoal dark:text-white tracking-tight leading-[1.08] mb-4">
              OOTDGrils
            </h1>

            <p className="text-xs sm:text-sm tracking-[0.25em] uppercase text-charcoal/60 dark:text-cream/60 font-medium mb-6">
              W O M E N ' S &nbsp; C O L L E C T I O N
            </p>

            {/* Description */}
            <p className="max-w-md mx-auto text-sm sm:text-base text-charcoal/75 dark:text-cream/75 leading-relaxed mb-8">
              Kurasi busana wanita berkelas dengan siluet anggun, bahan premium, dan potensi komisi affiliate tertinggi hingga <span className="font-bold text-dustyRose">Rp 100.000+ per transaksi</span>.
            </p>

            {/* Call to Actions (matching "SHOP NOW" black luxury button) */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
              <Link
                href="/catalog"
                className="w-full sm:w-auto px-8 py-3.5 rounded-none bg-charcoal dark:bg-white text-white dark:text-charcoal hover:bg-dustyRose dark:hover:bg-softPink dark:hover:text-charcoal text-xs sm:text-sm tracking-[0.2em] font-semibold uppercase transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                <span>EXPLORE COLLECTION</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/auth/register"
                className="w-full sm:w-auto px-7 py-3.5 rounded-none border border-dustyRose text-dustyRose hover:bg-dustyRose hover:text-white text-xs sm:text-sm tracking-[0.2em] font-semibold uppercase transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>GABUNG AFFILIATE</span>
              </Link>
            </div>

            {/* Live Stats Pill */}
            <div className="mt-10 grid grid-cols-3 gap-6 sm:gap-10 border-t border-softPink/30 pt-6">
              <div>
                <p className="text-xl sm:text-2xl font-bold font-serif-luxury text-charcoal dark:text-white">500+</p>
                <p className="text-[11px] text-charcoal/60 dark:text-cream/60 uppercase tracking-wider">Produk Kurasi</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold font-serif-luxury text-dustyRose">Hingga 20%</p>
                <p className="text-[11px] text-charcoal/60 dark:text-cream/60 uppercase tracking-wider">Komisi Penjualan</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold font-serif-luxury text-charcoal dark:text-white">30 Hari</p>
                <p className="text-[11px] text-charcoal/60 dark:text-cream/60 uppercase tracking-wider">Masa Atribusi</p>
              </div>
            </div>

          </div>

          {/* Right Model Showcase (Matching Image 1 right duo) */}
          <div className="hidden lg:flex lg:col-span-3 flex-col items-center relative group">
            <div className="relative w-full aspect-[9/14] rounded-3xl overflow-hidden shadow-2xl border border-white/60 dark:border-white/10 group-hover:scale-[1.02] transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&auto=format&fit=crop&q=85"
                alt="Aurelia Parisian Outfit"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] tracking-widest uppercase font-semibold text-softPink">Atasan & Celana</span>
                <p className="text-sm font-serif-luxury font-medium">Parisian Tailored Chic</p>
                <span className="text-xs text-cream/90 font-bold">Komisi 12.5%</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
