import React from "react";
import { Star, Quote } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Jessica Tania",
      handle: "@jessica.ootd",
      role: "TikTok Fashion Creator (Diamond Tier)",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
      content: "Gabung di OOTDGrils bikin penghasilan affiliate aku melonjak 3x lipat dibanding program lain! Produknya bener-bener elegan dan gampang banget viral di TikTok Live.",
      earned: "Rp 38.500.000+",
      rating: 5,
    },
    {
      name: "Nadya Eka Putri",
      handle: "@nadya_stylediary",
      role: "Instagram Stylist & Modest Influencer",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80",
      content: "Suka banget sama sistem tracking-nya yang jelas dan transparan. Waktu penarikan komisi ke rekening BCA juga cepet banget diproses adminnya.",
      earned: "Rp 24.873.000+",
      rating: 5,
    },
    {
      name: "Sarah Amanda",
      handle: "@sarahootd.daily",
      role: "Mahasiswi & Part-Time Creator",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80",
      content: "Awalnya iseng share link kulot dan dress di story WhatsApp & bio TikTok. Nggak nyangka komisinya bisa buat bayar uang kuliah sendiri!",
      earned: "Rp 12.400.000+",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-white dark:bg-[#1C161C] border-t border-softPink/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-dustyRose font-sans">
            Cerita Sukses Partner
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal dark:text-white mt-1">
            Dipercaya Oleh Ratusan Fashion Creator
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-cream dark:bg-[#201A20] border border-softPink/25 flex flex-col justify-between shadow-sm hover:shadow-lg transition-all"
            >
              <div>
                {/* Rating stars */}
                <div className="flex items-center gap-1 text-amber-500 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-xs sm:text-sm text-charcoal/80 dark:text-cream/80 italic leading-relaxed mb-6">
                  "{t.content}"
                </p>
              </div>

              {/* Creator details */}
              <div className="pt-4 border-t border-softPink/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-softPink"
                  />
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-charcoal dark:text-white">
                      {t.name}
                    </h4>
                    <p className="text-[11px] text-dustyRose font-medium">{t.handle}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-charcoal/50 dark:text-cream/50 block">Penghasilan</span>
                  <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                    {t.earned}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
