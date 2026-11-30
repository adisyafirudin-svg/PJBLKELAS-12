"use client";

import React, { useState } from "react";
import { MessageCircle, Mail, MapPin, Send, CheckCircle2, Clock } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    whatsapp: "",
    subject: "Pertanyaan Program Affiliate",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleOpenWhatsApp = () => {
    const text = `Halo Admin OOTDGrils, saya ${formData.name || 'Partner'} ingin berkonsultasi mengenai program affiliate.`;
    window.open(`https://wa.me/6288231251699?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="pt-28 pb-20 bg-cream dark:bg-[#181418] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-dustyRose font-sans">
            Hubungi Kami
          </span>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal dark:text-white mt-1">
            Ada Pertanyaan? Kami Siap Membantu
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-charcoal/60 dark:text-cream/60">
            Tim support dan relationship manager affiliate OOTDGrils siap mendampingi kebutuhan promosi dan pencairan komisimu.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Contact Details Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* WhatsApp Direct Card */}
            <div className="p-6 rounded-3xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-500/30 flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-md">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-charcoal dark:text-white">
                  Customer Service WhatsApp
                </h4>
                <p className="text-xs text-charcoal/70 dark:text-cream/70 mt-1 leading-relaxed">
                  Respon cepat untuk panduan pendaftaran, verifikasi pesanan & approval withdrawal: <strong className="text-emerald-600 dark:text-emerald-400 font-semibold">+62 882-3125-1699</strong>
                </p>
                <button
                  onClick={handleOpenWhatsApp}
                  className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat WhatsApp (+62 882-3125-1699)
                </button>
              </div>
            </div>

            {/* Email Card */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#201A20] border border-softPink/25 shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-dustyRose/20 text-dustyRose flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-charcoal dark:text-white">
                  Email Resmi Kemitraan
                </h4>
                <p className="text-xs text-charcoal/70 dark:text-cream/70 mt-1">
                  Untuk kolaborasi brand dan permohonan merchant fashion.
                </p>
                <a
                  href="mailto:partnership@ootdgrils.id"
                  className="text-xs font-semibold text-dustyRose hover:underline mt-2 block"
                >
                  partnership@ootdgrils.id
                </a>
              </div>
            </div>

            {/* Jam Kerja & Lokasi */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#201A20] border border-softPink/25 shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-softPink/20 text-dustyRose flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-charcoal dark:text-white">
                  Jam Operasional & Verifikasi
                </h4>
                <p className="text-xs text-charcoal/70 dark:text-cream/70 mt-1">
                  Senin - Sabtu: 09:00 - 18:00 WIB
                </p>
                <p className="text-[11px] text-charcoal/50 dark:text-cream/50 mt-1">
                  Verifikasi pesanan & batch pencairan dana diproses tiap hari kerja.
                </p>
              </div>
            </div>

          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 bg-white dark:bg-[#201A20] p-8 sm:p-10 rounded-3xl border border-softPink/25 shadow-sm">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif-luxury text-2xl font-bold text-charcoal dark:text-white">
                  Pesan Anda Telah Diterima!
                </h3>
                <p className="text-xs sm:text-sm text-charcoal/60 dark:text-cream/60 max-w-md mx-auto">
                  Terima kasih sudah menghubungi OOTDGrils Affiliate Center. Tim kami akan merespon melalui WhatsApp atau Email dalam 1x24 jam.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full bg-dustyRose text-white text-xs font-semibold"
                >
                  Kirim Pesan Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-serif-luxury text-2xl font-bold text-charcoal dark:text-white mb-2">
                  Kirim Pesan
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                      Nama Lengkap:
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Nama Anda"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm bg-cream dark:bg-[#181418] border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                      Email:
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="email@domain.com"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm bg-cream dark:bg-[#181418] border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                      Nomor WhatsApp:
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      placeholder="+62 8..."
                      className="w-full px-4 py-2.5 text-xs sm:text-sm bg-cream dark:bg-[#181418] border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                      Topik / Kebutuhan:
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2.5 text-xs sm:text-sm bg-cream dark:bg-[#181418] border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                    >
                      <option value="Pertanyaan Program Affiliate">Pertanyaan Program Affiliate</option>
                      <option value="Verifikasi Transaksi / Pesanan">Verifikasi Transaksi / Pesanan</option>
                      <option value="Bantuan Penarikan Saldo">Bantuan Penarikan Saldo</option>
                      <option value="Kemitraan Brand / Merchant">Kemitraan Brand / Merchant</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                    Pesan Detail:
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tuliskan pertanyaan atau kendala yang Anda alami..."
                    className="w-full px-4 py-2.5 text-xs sm:text-sm bg-cream dark:bg-[#181418] border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-charcoal dark:bg-white text-white dark:text-charcoal hover:bg-dustyRose dark:hover:bg-softPink dark:hover:text-charcoal text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim Pesan</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
