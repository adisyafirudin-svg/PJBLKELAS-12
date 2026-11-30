import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, ShieldCheck, Zap, DollarSign } from "lucide-react";

export function PromoBanner() {
  return (
    <section className="py-16 bg-cream dark:bg-[#181418] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-[#C77D91] via-[#D98698] to-[#E8A7B5] p-8 sm:p-12 lg:p-16 text-white shadow-2xl overflow-hidden">
          
          {/* Decorative shapes */}
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/10 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-charcoal/10 blur-2xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold tracking-wider uppercase">
                <Sparkles className="w-4 h-4" />
                <span>Program Kreator Eksklusif @ootdgrils.id</span>
              </div>

              <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-normal leading-tight">
                Raih Penghasilan Tambahan Hingga Puluhan Juta Tiap Bulan
              </h2>

              <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-2xl">
                Cukup pilih busana favoritmu, salin link referral unik, lalu sematkan di keranjang kuning TikTok Shop, Shopee Live, atau bio Instagram kamu. Kami urus pencatatan komisi dan verifikasi otomatis!
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-6 text-xs sm:text-sm font-medium">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5" />
                  <span>Atribusi Last-Click 30 Hari</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  <span>Pencairan Cepat ke Rekening</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  <span>Komisi s/d 20%</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center items-stretch lg:items-end">
              <Link
                href="/auth/register"
                className="px-8 py-4 rounded-xl bg-charcoal text-white hover:bg-white hover:text-charcoal text-xs tracking-widest uppercase font-bold text-center transition-all shadow-xl flex items-center justify-center gap-2"
              >
                <span>DAFTAR GRATIS SEKARANG</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/about"
                className="px-8 py-4 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-xs tracking-widest uppercase font-bold text-center transition-all"
              >
                PELAJARI CARA KERJA
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
