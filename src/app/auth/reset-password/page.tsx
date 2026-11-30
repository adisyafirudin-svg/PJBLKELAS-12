"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Sparkles, Lock, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

export default function ResetPasswordPage() {
  const router = useRouter();
  const { resetPassword } = useAuth();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (newPassword.length < 6) {
      setErrorMsg("Kata sandi baru minimal harus 6 karakter.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMsg("Konfirmasi kata sandi tidak cocok.");
      return;
    }

    setLoading(true);
    try {
      const res = await resetPassword(newPassword);
      if (res.success) {
        setSuccessMsg(res.message);
        setTimeout(() => {
          router.push("/auth/login");
        }, 2000);
      } else {
        setErrorMsg(res.message);
      }
    } catch {
      setErrorMsg("Terjadi kesalahan saat memperbarui kata sandi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-28 pb-20 bg-cream dark:bg-[#181418] min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white dark:bg-[#201A20] rounded-3xl p-8 sm:p-10 border border-softPink/25 shadow-2xl animate-fade-in">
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
            Atur Ulang Kata Sandi
          </h1>
          <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-1">
            Masukkan kata sandi baru untuk akun OOTDGrils Anda
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-300 text-red-600 dark:text-red-400 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="mb-4 p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 text-emerald-700 dark:text-emerald-300 text-xs flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
              Kata Sandi Baru:
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-charcoal/40 dark:text-cream/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-cream dark:bg-[#181418] border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
              Konfirmasi Kata Sandi Baru:
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-charcoal/40 dark:text-cream/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ulangi kata sandi baru"
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-cream dark:bg-[#181418] border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-2xl bg-dustyRose hover:bg-softPink text-white hover:text-charcoal text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md"
          >
            {loading ? "Menyimpan..." : "Perbarui Kata Sandi"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-charcoal/70 dark:text-cream/70">
          Sudah ingat kata sandi Anda?{" "}
          <Link href="/auth/login" className="font-semibold text-dustyRose hover:underline">
            Masuk Kembali
          </Link>
        </div>
      </div>
    </div>
  );
}
