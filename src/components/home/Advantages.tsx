import React from "react";
import { DollarSign, Clock, BarChart3, CheckCircle2, Shield, HeartHandshake } from "lucide-react";

export function Advantages() {
  const advantages = [
    {
      icon: DollarSign,
      title: "Komisi Tertinggi Hingga 20%",
      description: "Kami memberikan bagi hasil komisi premium di atas rata-rata industri fashion bagi seluruh level affiliate.",
    },
    {
      icon: Clock,
      title: "Masa Atribusi 30 Hari",
      description: "Dengan aturan Last-Click 30 hari, setiap pengunjung yang membeli dalam kurun waktu sebulan tetap menjadi komisimu.",
    },
    {
      icon: BarChart3,
      title: "Real-Time Tracking & Analytics",
      description: "Pantau performa klik, pesanan, dan konversi harian dari TikTok Live, Shopee, hingga Instagram secara akurat.",
    },
    {
      icon: Shield,
      title: "Pencairan Transparan & Aman",
      description: "Tarik saldo komisimu kapan saja langsung ke bank lokal (BCA, Mandiri, BRI, BNI) atau e-wallet pilihanmu tanpa ribet.",
    },
  ];

  return (
    <section className="py-20 bg-cream dark:bg-[#181418]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-dustyRose font-sans">
            Mengapa Memilih Kami
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal dark:text-white mt-1">
            Keunggulan OOTDGrils Affiliate
          </h2>
          <p className="mt-3 text-sm text-charcoal/60 dark:text-cream/60 leading-relaxed">
            Dirancang khusus untuk mendukung pertumbuhan fashion creator dan affiliate marketer di Indonesia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {advantages.map((adv, idx) => {
            const Icon = adv.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-white dark:bg-[#201A20] border border-softPink/25 hover:border-dustyRose hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-dustyRose to-softPink text-white flex items-center justify-center mb-6 shadow-md shadow-softPink/30">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif-luxury text-xl font-semibold text-charcoal dark:text-white mb-3">
                  {adv.title}
                </h3>
                <p className="text-xs sm:text-sm text-charcoal/70 dark:text-cream/70 leading-relaxed flex-1">
                  {adv.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
