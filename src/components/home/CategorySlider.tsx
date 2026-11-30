"use client";

import React from "react";
import Link from "next/link";
import { initialCategories } from "@/data/mockData";
import { ArrowRight } from "lucide-react";

export function CategorySlider() {
  return (
    <section className="py-20 bg-cream dark:bg-[#181418] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-semibold tracking-widest uppercase text-dustyRose font-sans">
              Kategori Terfavorit
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-normal text-charcoal dark:text-white mt-1">
              Jelajahi Berdasarkan Kategori
            </h2>
          </div>
          <Link
            href="/catalog"
            className="mt-4 sm:mt-0 text-xs font-semibold tracking-wider uppercase text-charcoal dark:text-cream hover:text-dustyRose flex items-center gap-1.5 transition-colors group"
          >
            <span>Lihat Semua Koleksi</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Categories Grid (8 categories) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {initialCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/catalog?category=${cat.slug}`}
              className="group flex flex-col items-center text-center p-3 rounded-2xl bg-white dark:bg-[#201A20] border border-softPink/20 hover:border-dustyRose hover:shadow-lg transition-all duration-300"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden mb-3 relative ring-2 ring-softPink/30 group-hover:ring-dustyRose transition-all">
                <img
                  src={cat.image_url}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="font-serif-luxury text-sm font-semibold text-charcoal dark:text-white group-hover:text-dustyRose transition-colors">
                {cat.name}
              </h3>
              <span className="text-[11px] text-charcoal/50 dark:text-cream/50 mt-0.5">
                Koleksi
              </span>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
