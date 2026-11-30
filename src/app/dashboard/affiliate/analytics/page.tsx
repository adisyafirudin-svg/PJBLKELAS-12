"use client";

import React, { useState } from "react";
import { DashboardLayoutShell } from "@/components/dashboard/DashboardLayoutShell";
import { formatRupiah } from "@/lib/utils";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Target, 
  Calendar, 
  Filter,
  ArrowUpRight 
} from "lucide-react";

export default function AffiliateAnalyticsPage() {
  const [period, setPeriod] = useState("30");

  const channelStats = [
    { channel: "TikTok Live", clicks: 1840, orders: 198, conv: "10.7%", comm: 38240000, color: "bg-charcoal text-white" },
    { channel: "Shopee Live", clicks: 1220, orders: 115, conv: "9.4%", comm: 24150000, color: "bg-orange-500 text-white" },
    { channel: "Instagram Story & Bio", clicks: 1150, orders: 82, conv: "7.1%", comm: 16420000, color: "bg-pink-600 text-white" },
    { channel: "Facebook Group & Reels", clicks: 400, orders: 18, conv: "4.5%", comm: 4492000, color: "bg-blue-600 text-white" },
  ];

  return (
    <DashboardLayoutShell role="affiliate">
      <div className="space-y-6 max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-charcoal dark:text-white">
              Analitik & Performa Penjualan
            </h1>
            <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-0.5">
              Analisis mendalam mengenai sumber trafik, rasio konversi keranjang kuning, dan penghasilan per kanal.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="px-3.5 py-1.5 text-xs bg-white dark:bg-[#1D171D] border border-softPink/30 rounded-2xl text-charcoal dark:text-white focus:outline-none"
            >
              <option value="7">7 Hari Terakhir</option>
              <option value="30">30 Hari Terakhir</option>
              <option value="90">3 Bulan Terakhir</option>
            </select>
          </div>
        </div>

        {/* 3 Summary KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-[#1D171D] p-5 rounded-3xl border border-softPink/25 shadow-sm">
            <span className="text-xs text-charcoal/60 dark:text-cream/60">Total Penjualan Kotor (GMV)</span>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-charcoal dark:text-white mt-1">
              Rp 555.340.000
            </h3>
            <span className="text-[11px] text-emerald-600 font-semibold mt-2 block">
              ↑ +18.4% dari periode sebelumnya
            </span>
          </div>

          <div className="bg-white dark:bg-[#1D171D] p-5 rounded-3xl border border-softPink/25 shadow-sm">
            <span className="text-xs text-charcoal/60 dark:text-cream/60">Rata-rata Rasio Konversi</span>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-dustyRose mt-1">
              8.95%
            </h3>
            <span className="text-[11px] text-charcoal/50 dark:text-cream/50 mt-2 block">
              Standar industri fashion: 3.5%
            </span>
          </div>

          <div className="bg-white dark:bg-[#1D171D] p-5 rounded-3xl border border-softPink/25 shadow-sm">
            <span className="text-xs text-charcoal/60 dark:text-cream/60">Pendapatan per Klik (EPC)</span>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
              Rp 18.069 / klik
            </h3>
            <span className="text-[11px] text-charcoal/50 dark:text-cream/50 mt-2 block">
              Nilai ekonomis setiap kunjungan
            </span>
          </div>
        </div>

        {/* Channel Breakdown Table */}
        <div className="bg-white dark:bg-[#1D171D] rounded-3xl border border-softPink/25 shadow-sm p-6 space-y-4">
          <h3 className="font-serif-luxury text-xl font-bold text-charcoal dark:text-white">
            Performa Berdasarkan Media & Kanal Sosial
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-cream/60 dark:bg-[#140F14] border-b border-softPink/20 text-charcoal/60 dark:text-cream/60 uppercase tracking-wider font-semibold">
                  <th className="py-3 px-4">Kanal Promosi</th>
                  <th className="py-3 px-4">Total Klik</th>
                  <th className="py-3 px-4">Pesanan Berhasil</th>
                  <th className="py-3 px-4">Conversion Rate</th>
                  <th className="py-3 px-4 text-right">Total Komisi Dihasilkan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-softPink/15">
                {channelStats.map((ch, idx) => (
                  <tr key={idx} className="hover:bg-softPink/5 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-charcoal dark:text-white">
                      {ch.channel}
                    </td>
                    <td className="py-3.5 px-4 font-medium">{ch.clicks.toLocaleString()}</td>
                    <td className="py-3.5 px-4 font-medium">{ch.orders}</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded-full bg-softPink/20 text-dustyRose font-bold">
                        {ch.conv}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right font-serif-luxury text-sm font-bold text-emerald-600 dark:text-emerald-400">
                      {formatRupiah(ch.comm)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </DashboardLayoutShell>
  );
}
