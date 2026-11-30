"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Sparkles, Heart, ArrowUpRight, Instagram, MessageCircle, Send } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#211B21] text-cream-100 pt-16 pb-10 border-t border-[#382E38] relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-softPink/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-dustyRose/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full overflow-hidden shadow-md shadow-softPink/30 bg-white border border-softPink/30 shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="OOTDGrils Logo"
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-serif-luxury text-2xl tracking-wider font-semibold text-white">
                OOTD<span className="text-softPink">Grils</span>
              </span>
            </div>
            <p className="text-sm text-cream/70 leading-relaxed pr-6">
              Pusat kurasi fashion wanita nomor satu di Indonesia. Kami menghubungkan fashion creator, influencer TikTok, dan pecinta OOTD dengan busana premium berkomisi tinggi hingga 20%.
            </p>

            {/* Social channels */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://tiktok.com/@ootdgrils.id"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-softPink hover:text-charcoal flex items-center justify-center transition-colors text-cream text-xs font-semibold"
                aria-label="TikTok OOTDGrils"
              >
                TikTok
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-softPink hover:text-charcoal flex items-center justify-center transition-colors text-cream"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/6288231251699"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-softPink hover:text-charcoal flex items-center justify-center transition-colors text-cream"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-softPink font-sans">
              Eksplorasi
            </h4>
            <ul className="space-y-2 text-sm text-cream/70">
              <li>
                <Link href="/catalog" className="hover:text-softPink transition-colors">
                  Semua Produk
                </Link>
              </li>
              <li>
                <Link href="/catalog?category=dress" className="hover:text-softPink transition-colors">
                  Dress & Gaun Pesta
                </Link>
              </li>
              <li>
                <Link href="/catalog?category=atasan" className="hover:text-softPink transition-colors">
                  Atasan & Blouse
                </Link>
              </li>
              <li>
                <Link href="/catalog?category=hijab" className="hover:text-softPink transition-colors">
                  Hijab Silk & Voal
                </Link>
              </li>
              <li>
                <Link href="/catalog?sort=trending" className="hover:text-softPink transition-colors">
                  Koleksi Trending
                </Link>
              </li>
            </ul>
          </div>

          {/* Affiliate Program */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-softPink font-sans">
              Program Affiliate
            </h4>
            <ul className="space-y-2 text-sm text-cream/70">
              <li>
                <Link href="/auth/register" className="hover:text-softPink transition-colors flex items-center gap-1">
                  Daftar Affiliate <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>
                <Link href="/auth/login" className="hover:text-softPink transition-colors">
                  Login Dashboard
                </Link>
              </li>
              <li>
                <Link href="/about#komisi" className="hover:text-softPink transition-colors">
                  Struktur Komisi
                </Link>
              </li>
              <li>
                <Link href="/about#syarat" className="hover:text-softPink transition-colors">
                  Syarat & Ketentuan
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-softPink transition-colors">
                  Bantuan Affiliate
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter / WhatsApp Update */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-softPink font-sans">
              Newsletter Fashion
            </h4>
            <p className="text-xs text-cream/60 leading-relaxed">
              Dapatkan info produk berpotensi viral & promo diskon khusus partner affiliate.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert("Terima kasih sudah berlangganan newsletter OOTDGrils!"); }} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Email kamu..."
                  required
                  className="w-full px-3.5 py-2 text-xs bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-softPink"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="absolute right-1 top-1 bottom-1 px-3 bg-dustyRose hover:bg-softPink text-white hover:text-charcoal rounded-lg flex items-center justify-center transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
            <div className="text-[11px] text-cream/40 flex items-center gap-1.5 pt-1">
              <span>Channel Resmi:</span>
              <span className="text-softPink font-medium">TikTok @ootdgrils.id</span>
            </div>
          </div>

        </div>

        {/* Bottom border & copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-cream/50 gap-4">
          <p>© {new Date().getFullYear()} OOTDGrils Affiliate Center. Seluruh hak cipta dilindungi.</p>
          <div className="flex items-center gap-6">
            <span>Mata Uang: IDR (Rupiah)</span>
            <span>Atribusi Cookie: 30 Hari (Last-Click)</span>
            <span className="flex items-center gap-1 text-softPink">
              Dibuat dengan <Heart className="w-3 h-3 fill-current" /> untuk Fashion Creators
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
