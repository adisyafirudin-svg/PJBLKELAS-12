"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Heart, Award, ShieldCheck, TrendingUp, Users, ArrowRight } from "lucide-react";

export default function AboutPage() {
  const tiers = [
    {
      tier: "Bronze",
      req: "0 - 50 Pesanan",
      comm: "10% Komisi",
      benefit: "Akses katalog dasar & link generator mandiri",
      color: "border-amber-700/40 bg-amber-50/50 dark:bg-amber-950/20",
    },
    {
      tier: "Silver",
      req: "51 - 150 Pesanan",
      comm: "12.5% Komisi",
      benefit: "Bonus campaign bulanan & akses sample busana",
      color: "border-slate-400/40 bg-slate-50/50 dark:bg-slate-900/20",
    },
    {
      tier: "Gold",
      req: "151 - 300 Pesanan",
      comm: "15% Komisi",
      benefit: "Dukungan live stream & prioritas verifikasi order",
      color: "border-yellow-500/40 bg-yellow-50/50 dark:bg-yellow-950/20",
    },
    {
      tier: "Diamond",
      req: "300+ Pesanan",
      comm: "Hingga 20% Komisi",
      benefit: "Dedicated affiliate manager & pembayaran instan harian",
      color: "border-cyan-500/40 bg-cyan-50/50 dark:bg-cyan-950/20",
    },
  ];

  return (
    <div className="pt-28 pb-20 bg-cream dark:bg-[#181418] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-softPink/20 text-dustyRose text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-4 h-4" />
            <span>Mengenal OOTDGrils</span>
          </div>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl font-normal text-charcoal dark:text-white leading-tight">
            Memberdayakan Fashion Creator Indonesia
          </h1>
          <p className="mt-4 text-sm sm:text-base text-charcoal/70 dark:text-cream/70 leading-relaxed">
            OOTDGrils didirikan dengan satu tujuan: memudahkan para kreator konten fashion wanita untuk memonetisasi audiens mereka melalui busana elegan berkualitas tinggi dengan komisi transparan.
          </p>
        </div>

        {/* Story & Visual Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 bg-white dark:bg-[#201A20] p-8 sm:p-12 rounded-3xl border border-softPink/25 shadow-sm">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold tracking-widest uppercase text-dustyRose">
              Cerita Kami
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-normal text-charcoal dark:text-white leading-snug">
              Dari TikTok Fashion Trend Hingga Ekosistem Affiliate Terintegrasi
            </h2>
            <p className="text-sm text-charcoal/75 dark:text-cream/75 leading-relaxed">
              Bermula dari channel TikTok <span className="font-semibold text-dustyRose">@ootdgrils.id</span> yang membagikan inspirasi OOTD harian, kami melihat tingginya permintaan terhadap busana feminin yang tidak hanya stylish namun juga nyaman dan terjangkau.
            </p>
            <p className="text-sm text-charcoal/75 dark:text-cream/75 leading-relaxed">
              OOTDGrils Affiliate Center lahir sebagai jembatan yang menghubungkan produsen pakaian wanita terbaik dengan ribuan affiliate creator di Shopee, TikTok Shop, dan Instagram.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-3">
              <div className="p-4 rounded-2xl bg-cream dark:bg-[#181418] border border-softPink/20">
                <p className="font-serif-luxury text-2xl font-bold text-dustyRose">Rp 2.4 Miliar+</p>
                <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-0.5">Total Komisi Terbayar</p>
              </div>
              <div className="p-4 rounded-2xl bg-cream dark:bg-[#181418] border border-softPink/20">
                <p className="font-serif-luxury text-2xl font-bold text-charcoal dark:text-white">1.200+</p>
                <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-0.5">Creator Partner Aktif</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-softPink/30">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000&auto=format&fit=crop&q=85"
                alt="OOTDGrils Team & Fashion Studio"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Visi & Misi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#201A20] border border-softPink/25 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-softPink/20 text-dustyRose flex items-center justify-center mb-6">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-2xl font-bold text-charcoal dark:text-white mb-3">
              Visi Kami
            </h3>
            <p className="text-sm text-charcoal/70 dark:text-cream/70 leading-relaxed">
              Menjadi platform kurasi fashion wanita dan jaringan affiliate marketing nomor satu di Asia Tenggara yang menginspirasi wanita tampil percaya diri sekaligus menciptakan kemandirian finansial bagi para kreator lokal.
            </p>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#201A20] border border-softPink/25 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-dustyRose/20 text-dustyRose flex items-center justify-center mb-6">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-2xl font-bold text-charcoal dark:text-white mb-3">
              Misi Kami
            </h3>
            <ul className="text-sm text-charcoal/70 dark:text-cream/70 space-y-2.5 leading-relaxed">
              <li>• Mengkurasi produk pakaian wanita berkualitas tinggi dengan standar estetika feminin elegan.</li>
              <li>• Menyediakan sistem komisi affiliate yang adil, transparan, dan teknologi tracking mutakhir.</li>
              <li>• Memberikan pelatihan dan panduan konten agar para affiliate dapat meraih konversi maksimal.</li>
            </ul>
          </div>
        </div>

        {/* Tier Komisi Affiliate */}
        <div id="komisi" className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold tracking-widest uppercase text-dustyRose">
              Jenjang Karir Creator
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-normal text-charcoal dark:text-white mt-1">
              Tingkatan Tier & Keuntungan Komisi
            </h2>
            <p className="text-xs sm:text-sm text-charcoal/60 dark:text-cream/60 mt-2">
              Semakin banyak penjualan yang kamu hasilkan, semakin tinggi persentase komisi dan fasilitas eksklusif yang kamu dapatkan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tiers.map((t) => (
              <div
                key={t.tier}
                className={`p-6 rounded-3xl border ${t.color} flex flex-col justify-between transition-all hover:scale-[1.02] shadow-sm`}
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-charcoal/60 dark:text-cream/60">
                    Tier {t.tier}
                  </span>
                  <h4 className="font-serif-luxury text-2xl font-bold text-charcoal dark:text-white mt-1 mb-2">
                    {t.comm}
                  </h4>
                  <p className="text-xs text-dustyRose font-semibold mb-4">{t.req}</p>
                  <p className="text-xs text-charcoal/70 dark:text-cream/70 leading-relaxed">
                    {t.benefit}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center p-12 rounded-3xl bg-gradient-to-r from-dustyRose to-softPink text-white shadow-xl">
          <h3 className="font-serif-luxury text-3xl font-bold mb-3">Siap Menjadi Bagian dari OOTDGrils?</h3>
          <p className="text-sm text-white/90 max-w-xl mx-auto mb-6">
            Pendaftaran affiliate 100% gratis tanpa biaya keanggotaan. Mulai langkah suksesmu hari ini!
          </p>
          <Link
            href="/auth/register"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-charcoal text-white hover:bg-white hover:text-charcoal text-xs font-bold uppercase tracking-widest transition-all"
          >
            <span>Daftar Sekarang</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
