"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Sparkles, Shield, UserCheck, Lock, Mail, ArrowRight, X, CheckCircle2 } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("redirect");

  const { login, loginAsDemo, forgotPassword } = useAuth();

  const [activeRoleTab, setActiveRoleTab] = useState<"affiliate" | "admin">("affiliate");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Forgot Password Modal State
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotSuccessMsg, setForgotSuccessMsg] = useState("");
  const [forgotErrorMsg, setForgotErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const ok = await login(email, password, activeRoleTab);
      if (ok) {
        if (redirectUrl) {
          router.push(redirectUrl);
        } else if (activeRoleTab === "admin") {
          router.push("/dashboard/admin");
        } else {
          router.push("/dashboard/affiliate");
        }
      } else {
        setErrorMsg("Email atau kata sandi tidak cocok. Silakan coba kembali atau gunakan tombol Akses Cepat di bawah.");
      }
    } catch {
      setErrorMsg("Terjadi kesalahan saat masuk. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = (role: "admin" | "affiliate") => {
    loginAsDemo(role);
    if (redirectUrl) {
      router.push(redirectUrl);
    } else if (role === "admin") {
      router.push("/dashboard/admin");
    } else {
      router.push("/dashboard/affiliate");
    }
  };

  const handleForgotPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setForgotLoading(true);
    setForgotSuccessMsg("");
    setForgotErrorMsg("");

    try {
      const res = await forgotPassword(forgotEmail);
      if (res.success) {
        setForgotSuccessMsg(res.message);
      } else {
        setForgotErrorMsg(res.message);
      }
    } catch {
      setForgotErrorMsg("Gagal mengirim email reset kata sandi.");
    } finally {
      setForgotLoading(false);
    }
  };

  return (
    <div className="pt-28 pb-20 bg-cream dark:bg-[#181418] min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white dark:bg-[#201A20] rounded-3xl p-8 sm:p-10 border border-softPink/25 shadow-2xl animate-fade-in relative">
        
        {/* Header */}
        <div className="text-center mb-8">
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
            Masuk ke OOTDGrils
          </h1>
          <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-1">
            Akses dashboard monitoring komisi dan performa affiliatemu
          </p>
        </div>

        {/* Role Tab Selector */}
        <div className="grid grid-cols-2 p-1 rounded-2xl bg-cream dark:bg-[#181418] border border-softPink/30 mb-6">
          <button
            type="button"
            onClick={() => setActiveRoleTab("affiliate")}
            className={`py-2 text-xs font-semibold rounded-xl transition-all ${
              activeRoleTab === "affiliate"
                ? "bg-dustyRose text-white shadow-sm"
                : "text-charcoal/70 dark:text-cream/70 hover:text-dustyRose"
            }`}
          >
            💎 Affiliate Partner
          </button>
          <button
            type="button"
            onClick={() => setActiveRoleTab("admin")}
            className={`py-2 text-xs font-semibold rounded-xl transition-all ${
              activeRoleTab === "admin"
                ? "bg-charcoal dark:bg-white text-white dark:text-charcoal shadow-sm"
                : "text-charcoal/70 dark:text-cream/70 hover:text-dustyRose"
            }`}
          >
            🛡️ Admin Master
          </button>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-xs font-medium border border-red-200 dark:border-red-800">
            {errorMsg}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
              Email Terdaftar:
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-charcoal/40 dark:text-cream/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={activeRoleTab === 'admin' ? "admin@ootdgrils.id" : "affiliate@ootdgrils.id"}
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-cream dark:bg-[#181418] border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-charcoal dark:text-white">
                Kata Sandi:
              </label>
              <button
                type="button"
                onClick={() => {
                  setForgotEmail(email);
                  setIsForgotModalOpen(true);
                }}
                className="text-[11px] text-dustyRose hover:underline"
              >
                Lupa sandi?
              </button>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-charcoal/40 dark:text-cream/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-cream dark:bg-[#181418] border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-2xl bg-dustyRose hover:bg-softPink text-white hover:text-charcoal text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md"
          >
            {loading ? "Memverifikasi..." : "Masuk ke Dashboard"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* 1-Click Demo Logins for smooth evaluation */}
        <div className="mt-6 pt-6 border-t border-softPink/20 space-y-2.5">
          <p className="text-[11px] uppercase tracking-wider font-bold text-center text-charcoal/50 dark:text-cream/50">
            Akses Cepat (Demo Instant):
          </p>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemo("admin")}
              className="py-2.5 px-3 rounded-xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-xs font-semibold hover:bg-purple-100 transition-colors flex items-center justify-center gap-1.5"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Demo</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemo("affiliate")}
              className="py-2.5 px-3 rounded-xl bg-dustyRose/15 border border-dustyRose/30 text-dustyRose text-xs font-semibold hover:bg-dustyRose/25 transition-colors flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Affiliate Demo</span>
            </button>
          </div>
        </div>

        {/* Footer link to register */}
        <div className="mt-6 text-center text-xs text-charcoal/70 dark:text-cream/70">
          Belum terdaftar sebagai partner?{" "}
          <Link href="/auth/register" className="font-semibold text-dustyRose hover:underline">
            Daftar Affiliate Sekarang
          </Link>
        </div>

      </div>

      {/* Forgot Password Modal */}
      {isForgotModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-[#201A20] w-full max-w-md rounded-3xl p-6 sm:p-8 shadow-2xl border border-softPink/30 relative">
            <button
              onClick={() => setIsForgotModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-charcoal/50 hover:bg-softPink/20 hover:text-dustyRose transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif-luxury text-2xl font-bold text-charcoal dark:text-white mb-2">
              Lupa Kata Sandi?
            </h3>
            <p className="text-xs text-charcoal/60 dark:text-cream/60 mb-4 leading-relaxed">
              Masukkan alamat email akun Anda. Kami akan mengirimkan tautan untuk mengatur ulang kata sandi Anda.
            </p>

            {forgotSuccessMsg ? (
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs flex items-start gap-2 mb-4">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{forgotSuccessMsg}</span>
              </div>
            ) : (
              <form onSubmit={handleForgotPasswordSubmit} className="space-y-4">
                {forgotErrorMsg && (
                  <div className="p-3 rounded-xl bg-red-50 text-red-600 text-xs font-medium">
                    {forgotErrorMsg}
                  </div>
                )}
                <div>
                  <label className="text-xs font-semibold block mb-1">Email Anda:</label>
                  <input
                    type="email"
                    required
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full px-3.5 py-2.5 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                  />
                </div>
                <button
                  type="submit"
                  disabled={forgotLoading}
                  className="w-full py-3 rounded-xl bg-dustyRose text-white text-xs font-bold uppercase tracking-wider hover:bg-softPink hover:text-charcoal transition-colors"
                >
                  {forgotLoading ? "Mengirim..." : "Kirim Tautan Reset"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="pt-32 pb-20 max-w-md mx-auto px-4 text-center">
        <div className="w-10 h-10 rounded-full border-4 border-dustyRose border-t-transparent animate-spin mx-auto mb-3" />
        <p className="text-xs text-charcoal/60">Memuat halaman masuk...</p>
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}
