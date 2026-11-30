"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Sparkles, CheckCircle2, User, Mail, MessageCircle, FileText, ArrowRight, ShieldCheck } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const { registerAffiliate } = useAuth();

  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    whatsapp: "",
    tiktokUsername: "",
    bio: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const ok = await registerAffiliate({
        fullName: formData.fullName,
        username: formData.username || formData.tiktokUsername.replace('@', ''),
        email: formData.email,
        whatsapp: formData.whatsapp,
        bio: `${formData.bio} (TikTok: ${formData.tiktokUsername})`,
        password: formData.password,
      });

      if (ok) {
        setSuccess(true);
      }
    } catch {
      alert("Gagal melakukan pendaftaran. Silakan coba kembali.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-28 pb-20 bg-cream dark:bg-[#181418] min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-lg bg-white dark:bg-[#201A20] rounded-3xl p-8 sm:p-10 border border-softPink/25 shadow-2xl animate-fade-in">
        
        {success ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="font-serif-luxury text-3xl font-bold text-charcoal dark:text-white">
              Pendaftaran Berhasil!
            </h2>
            <div className="p-4 rounded-2xl bg-cream dark:bg-charcoal text-xs text-charcoal/70 dark:text-cream/70 leading-relaxed border border-softPink/20 text-left space-y-2">
              <p className="font-bold text-dustyRose flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> Status Akun: Menunggu Persetujuan Admin
              </p>
              <p>
                Sesuai regulasi OOTDGrils, pendaftaran affiliate baru akan ditinjau oleh tim admin dalam 1x24 jam untuk memverifikasi akun sosial mediamu.
              </p>
              <p>
                Kamu tetap dapat melihat overview dashboard affiliatemu sekarang!
              </p>
            </div>
            <button
              onClick={() => router.push("/dashboard/affiliate")}
              className="w-full py-3 rounded-2xl bg-dustyRose hover:bg-softPink text-white hover:text-charcoal text-xs font-bold uppercase tracking-wider transition-all shadow-md"
            >
              Buka Dashboard Affiliate Saya
            </button>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="text-center mb-6">
              <div className="w-16 h-16 rounded-full overflow-hidden shadow-lg shadow-softPink/40 mx-auto mb-3 border-2 border-softPink/40 bg-white">
                <Image
                  src="/images/logo.png"
                  alt="OOTDGrils Logo"
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              <h1 className="font-serif-luxury text-3xl font-bold text-charcoal dark:text-white">
                Daftar Affiliate OOTDGrils
              </h1>
              <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-1">
                Gabung bersama ratusan fashion creator dan raih komisi hingga 20%
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                    Nama Lengkap:
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Contoh: Alya Putri"
                    className="w-full px-3.5 py-2.5 text-xs bg-cream dark:bg-[#181418] border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                    Username / ID:
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    placeholder="alyaputri"
                    className="w-full px-3.5 py-2.5 text-xs bg-cream dark:bg-[#181418] border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                    Email:
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="nama@gmail.com"
                    className="w-full px-3.5 py-2.5 text-xs bg-cream dark:bg-[#181418] border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                    WhatsApp:
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    placeholder="088231251699"
                    className="w-full px-3.5 py-2.5 text-xs bg-cream dark:bg-[#181418] border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                  Akun TikTok / Instagram:
                </label>
                <input
                  type="text"
                  required
                  value={formData.tiktokUsername}
                  onChange={(e) => setFormData({ ...formData, tiktokUsername: e.target.value })}
                  placeholder="@username.tiktok"
                  className="w-full px-3.5 py-2.5 text-xs bg-cream dark:bg-[#181418] border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                  Bio Singkat / Niche Fashion:
                </label>
                <textarea
                  rows={2}
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="Ceritakan gaya fashion atau fokus kontenmu (misal: hijab outfit, casual chic, kuliah)..."
                  className="w-full px-3.5 py-2.5 text-xs bg-cream dark:bg-[#181418] border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                  Kata Sandi:
                </label>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Minimal 8 karakter"
                  className="w-full px-3.5 py-2.5 text-xs bg-cream dark:bg-[#181418] border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-2xl bg-charcoal dark:bg-white text-white dark:text-charcoal hover:bg-dustyRose dark:hover:bg-softPink dark:hover:text-charcoal text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  {loading ? "Mendaftarkan..." : "Daftar Sebagai Affiliate Partner"}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>

            <div className="mt-6 text-center text-xs text-charcoal/70 dark:text-cream/70">
              Sudah memiliki akun?{" "}
              <Link href="/auth/login" className="font-semibold text-dustyRose hover:underline">
                Masuk di Sini
              </Link>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
