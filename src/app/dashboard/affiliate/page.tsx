"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DashboardLayoutShell } from "@/components/dashboard/DashboardLayoutShell";
import { useAuth } from "@/context/AuthContext";
import { formatRupiah } from "@/lib/utils";
import {
  Sparkles,
  Target,
  Megaphone,
  DollarSign,
  Users,
  ArrowUpRight,
  Calendar,
  ChevronRight,
} from "lucide-react";

function AffiliateDashboardOverview() {
  const { user, affiliateData } = useAuth();
  const [activeDate, setActiveDate] = useState("Hari Ini");

  const displayName = user?.full_name?.split(" ")[0] || "Creator";
  const tier = affiliateData?.tier || "Silver";
  const balance = affiliateData?.available_balance ?? 0;
  const commission = affiliateData?.total_commission ?? 0;
  const totalClicks = affiliateData?.total_clicks ?? 0;
  const totalOrders = affiliateData?.total_orders ?? 0;

  const xp = Math.min(1700, totalOrders * 100);
  const xpPct = Math.round((xp / 1700) * 100);

  const chartPoints = [
    { day: "H-6", value: 0 },
    { day: "H-5", value: 0 },
    { day: "H-4", value: 0 },
    { day: "H-3", value: 0 },
    { day: "H-2", value: 0 },
    { day: "Kemarin", value: 0 },
    { day: "Hari Ini", value: totalClicks, active: true },
  ];

  const maxChartVal = Math.max(...chartPoints.map((p) => p.value), 1);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Pending Account Notice if newly registered */}
      {affiliateData?.status === "pending" && (
        <div className="p-4 rounded-3xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 text-amber-800 dark:text-amber-300 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
            <span>Akun affiliatemu sedang dalam antrean verifikasi admin.</span>
          </div>
          <span className="font-semibold text-amber-700 dark:text-amber-400">Proses ~1x24 jam</span>
        </div>
      )}

      {/* Top Welcome & Date Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-charcoal dark:text-white flex items-center gap-2">
            <span>Welcome Back, {displayName}!</span>
          </h1>
          <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-0.5">
            Pertahankan performa kontenmu & maksimalkan komisi penjualan fashion.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-white dark:bg-[#1D171D] border border-softPink/25 text-xs text-charcoal/70 dark:text-cream/70 shadow-sm">
            <Calendar className="w-3.5 h-3.5 text-dustyRose" />
            <span>Bulanan - 2026</span>
          </div>
        </div>
      </div>

      {/* Top Banner Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Affiliate Level Progress Card */}
        <div className="lg:col-span-8 bg-white dark:bg-[#1D171D] p-6 rounded-3xl border border-softPink/25 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-charcoal/60 dark:text-cream/60">
                Affiliate Level Progress
              </span>
              <span className="text-xs font-mono font-bold text-dustyRose">
                Kode: {affiliateData?.referral_code || "-"}
              </span>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-500 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 shrink-0">
                <Sparkles className="w-7 h-7" />
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-lg font-serif-luxury font-bold text-charcoal dark:text-white">
                    {tier} Creator
                  </span>
                  <span className="text-xs font-mono font-bold text-charcoal/70 dark:text-cream/70">
                    {xp} / 1.700 XP
                  </span>
                </div>

                <div className="w-full h-3.5 rounded-full bg-cream dark:bg-charcoal overflow-hidden p-0.5 border border-softPink/20">
                  <div
                    style={{ width: `${Math.max(4, xpPct)}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-softPink via-amber-300 via-emerald-300 to-cyan-400"
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] text-charcoal/50 dark:text-cream/50 mt-1">
                  <span>Level Saat Ini: {tier}</span>
                  <span className="font-semibold text-dustyRose">Next: Crown Master (+5% Bonus)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-cream dark:bg-[#140F14] border border-softPink/20 text-[11px] text-charcoal/70 dark:text-cream/70 flex items-center justify-between">
            <span>ℹ️ Evaluasi kenaikan tier dilakukan pada hari terakhir setiap bulan berdasarkan omset penjualan.</span>
            <ChevronRight className="w-4 h-4 text-dustyRose shrink-0 ml-2" />
          </div>
        </div>

        {/* Available Balance Card */}
        <div className="lg:col-span-4 rounded-3xl bg-gradient-to-br from-[#5D8BF4] via-[#4A72D4] to-[#2E4A96] p-6 text-white shadow-xl flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between text-xs text-white/80 mb-2">
              <span className="font-medium">Saldo Tersedia (Available Balance)</span>
              <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px] font-bold">
                IDR
              </span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-extrabold tracking-tight mb-1">
              {formatRupiah(balance)}
            </h2>
            <p className="text-[11px] text-white/70">
              Metode pencairan: Transfer Bank & E-Wallet
            </p>
          </div>

          <div className="mt-6">
            <Link
              href="/dashboard/affiliate/withdrawal"
              className="w-full py-3 rounded-2xl bg-charcoal hover:bg-black text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg"
            >
              <span>Tarik Komisi (Pay Out)</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Click */}
        <div className="bg-white dark:bg-[#1D171D] p-5 rounded-3xl border border-softPink/25 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-charcoal/60 dark:text-cream/60">Total Klik Link</span>
            <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 flex items-center justify-center">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <h3 className="font-serif-luxury text-3xl font-bold text-charcoal dark:text-white">
            {totalClicks}
          </h3>
          <p className="text-[11px] text-charcoal/40 dark:text-cream/40 mt-3">
            Total klik referral tercatat
          </p>
        </div>

        {/* Metric 2: Active Campaign */}
        <div className="bg-white dark:bg-[#1D171D] p-5 rounded-3xl border border-softPink/25 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-charcoal/60 dark:text-cream/60">Pesanan Terkonfirmasi</span>
            <div className="w-8 h-8 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-600 flex items-center justify-center">
              <Megaphone className="w-4 h-4" />
            </div>
          </div>
          <h3 className="font-serif-luxury text-3xl font-bold text-charcoal dark:text-white">
            {totalOrders}
          </h3>
          <p className="text-[11px] text-charcoal/40 dark:text-cream/40 mt-3">
            Pesanan berhasil via linkmu
          </p>
        </div>

        {/* Metric 3: Total Commission */}
        <div className="bg-white dark:bg-[#1D171D] p-5 rounded-3xl border border-softPink/25 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-charcoal/60 dark:text-cream/60">Total Komisi Diterima</span>
            <div className="w-8 h-8 rounded-full bg-pink-50 dark:bg-pink-950/40 text-dustyRose flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-charcoal dark:text-white truncate">
            {formatRupiah(commission)}
          </h3>
          <p className="text-[11px] text-charcoal/40 dark:text-cream/40 mt-3">
            Akumulasi komisi terverifikasi
          </p>
        </div>

        {/* Metric 4: Pending Balance */}
        <div className="bg-white dark:bg-[#1D171D] p-5 rounded-3xl border border-softPink/25 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-charcoal/60 dark:text-cream/60">Komisi Pending</span>
            <div className="w-8 h-8 rounded-full bg-purple-50 dark:bg-purple-950/40 text-purple-600 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-charcoal dark:text-white truncate">
            {formatRupiah(affiliateData?.pending_commission ?? 0)}
          </h3>
          <p className="text-[11px] text-charcoal/40 dark:text-cream/40 mt-3">
            Menunggu verifikasi admin
          </p>
        </div>
      </div>

      {/* Click Performance Chart */}
      <div className="bg-white dark:bg-[#1D171D] p-6 rounded-3xl border border-softPink/25 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-serif-luxury text-xl font-bold text-charcoal dark:text-white">
              Click Performance
            </h3>
            <p className="text-xs text-charcoal/60 dark:text-cream/60">
              Aktivitas klik link harian dari kanal promosi
            </p>
          </div>
        </div>

        <div className="relative h-52 w-full pt-4 pb-4">
          <div className="h-full flex items-end justify-between gap-2 border-b border-softPink/20 pb-2">
            {chartPoints.map((pt, idx) => (
              <div
                key={idx}
                onClick={() => setActiveDate(pt.day)}
                className="flex-1 flex flex-col items-center gap-2 group cursor-pointer h-full justify-end"
              >
                <div
                  style={{ height: `${pt.value > 0 ? Math.max(12, (pt.value / maxChartVal) * 100) : 4}%` }}
                  className={`w-full max-w-[14px] rounded-t-full transition-all ${
                    pt.active || activeDate === pt.day
                      ? "bg-dustyRose shadow-md shadow-dustyRose/40"
                      : "bg-blue-200 dark:bg-blue-900/40 group-hover:bg-dustyRose/50"
                  }`}
                />
                <span className={`text-[10px] whitespace-nowrap ${
                  pt.active || activeDate === pt.day ? "font-bold text-dustyRose" : "text-charcoal/40 dark:text-cream/40"
                }`}>
                  {pt.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-softPink/20 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="p-3 rounded-2xl bg-cream dark:bg-charcoal border border-softPink/20">
            <span className="text-[11px] font-semibold text-charcoal/60 dark:text-cream/60 flex items-center justify-center gap-1.5">
              <span>📷 Instagram</span>
            </span>
            <p className="font-serif-luxury text-xl font-bold text-charcoal dark:text-white mt-1">0</p>
          </div>

          <div className="p-3 rounded-2xl bg-cream dark:bg-charcoal border border-softPink/20">
            <span className="text-[11px] font-semibold text-charcoal/60 dark:text-cream/60 flex items-center justify-center gap-1.5">
              <span>🛒 Shopee Live</span>
            </span>
            <p className="font-serif-luxury text-xl font-bold text-charcoal dark:text-white mt-1">0</p>
          </div>

          <div className="p-3 rounded-2xl bg-cream dark:bg-charcoal border border-softPink/20">
            <span className="text-[11px] font-semibold text-charcoal/60 dark:text-cream/60 flex items-center justify-center gap-1.5">
              <span>🎵 TikTok Live</span>
            </span>
            <p className="font-serif-luxury text-xl font-bold text-charcoal dark:text-white mt-1">0</p>
          </div>

          <div className="p-3 rounded-2xl bg-cream dark:bg-charcoal border border-softPink/20">
            <span className="text-[11px] font-semibold text-charcoal/60 dark:text-cream/60 flex items-center justify-center gap-1.5">
              <span>👥 Facebook</span>
            </span>
            <p className="font-serif-luxury text-xl font-bold text-charcoal dark:text-white mt-1">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AffiliatePage() {
  return (
    <DashboardLayoutShell role="affiliate">
      <AffiliateDashboardOverview />
    </DashboardLayoutShell>
  );
}
