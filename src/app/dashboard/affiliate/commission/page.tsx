"use client";

import React, { useState, useEffect } from "react";
import { DashboardLayoutShell } from "@/components/dashboard/DashboardLayoutShell";
import { useAuth } from "@/context/AuthContext";
import { formatRupiah, formatDate } from "@/lib/utils";
import { fetchOrders } from "@/lib/dataStore";
import { Order } from "@/types/database";
import { DollarSign, Clock, CheckCircle, Search, Sparkles } from "lucide-react";

export default function AffiliateCommissionPage() {
  const { affiliateData } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders().then((data) => {
      // Filter for this affiliate
      const myOrders = data.filter(o => o.affiliate_id === "aff-1" || o.affiliate_id === affiliateData?.id);
      setOrders(myOrders);
      setLoading(false);
    });
  }, [affiliateData]);

  const filtered = orders.filter((o) => {
    const matchStatus = filter === "all" || o.status === filter;
    const name = o.product?.name.toLowerCase() || "";
    const num = o.order_number.toLowerCase();
    return matchStatus && (name.includes(search.toLowerCase()) || num.includes(search.toLowerCase()));
  });

  return (
    <DashboardLayoutShell role="affiliate">
      <div className="space-y-6 max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-charcoal dark:text-white">
              Riwayat Transaksi & Komisi
            </h1>
            <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-0.5">
              Daftar seluruh komisi penjualan busana yang tercatat melalui tautan referralmu.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3.5 py-1.5 rounded-2xl bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-bold text-xs">
              Masa Atribusi: 30 Hari Aktif
            </span>
          </div>
        </div>

        {/* Filter bar */}
        <div className="bg-white dark:bg-[#1D171D] p-4 rounded-3xl border border-softPink/25 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto">
            {["all", "completed", "verified", "pending"].map((st) => (
              <button
                key={st}
                onClick={() => setFilter(st)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold capitalize whitespace-nowrap transition-all ${
                  filter === st
                    ? "bg-dustyRose text-white shadow-sm"
                    : "bg-cream dark:bg-[#140F14] text-charcoal/70 dark:text-cream/70 hover:text-dustyRose"
                }`}
              >
                {st === "all" ? "Semua Status" : st === "completed" ? "Selesai" : st === "verified" ? "Terverifikasi" : "Menunggu"}
              </button>
            ))}
          </div>

          <div className="relative max-w-xs w-full">
            <Search className="w-4 h-4 text-charcoal/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari produk atau no. order..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-cream dark:bg-[#140F14] border border-softPink/25 rounded-xl focus:outline-none focus:border-dustyRose"
            />
          </div>
        </div>

        {/* Commission Table */}
        <div className="bg-white dark:bg-[#1D171D] rounded-3xl border border-softPink/25 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-cream/60 dark:bg-[#140F14] border-b border-softPink/20 text-charcoal/60 dark:text-cream/60 uppercase tracking-wider font-semibold">
                  <th className="py-3.5 px-4">Nama Produk Fashion</th>
                  <th className="py-3.5 px-4">Tanggal Transaksi</th>
                  <th className="py-3.5 px-4">Nilai Pesanan</th>
                  <th className="py-3.5 px-4">Tarif (%)</th>
                  <th className="py-3.5 px-4">Nominal Komisi</th>
                  <th className="py-3.5 px-4">Status Komisi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-softPink/15">
                {filtered.map((ord) => {
                  const rate = ord.product?.commission_rate || 10;
                  const comm = Math.round((ord.amount * rate) / 100);
                  return (
                    <tr key={ord.id} className="hover:bg-softPink/5 transition-colors">
                      <td className="py-3.5 px-4">
                        <p className="font-bold text-charcoal dark:text-white line-clamp-1">
                          {ord.product?.name || "Busana Fashion"}
                        </p>
                        <span className="text-[10px] text-charcoal/50 dark:text-cream/50 font-mono">
                          {ord.order_number} • {ord.marketplace}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">{formatDate(ord.created_at)}</td>
                      <td className="py-3.5 px-4 font-medium">{formatRupiah(ord.amount)}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded-full bg-softPink/20 text-dustyRose font-bold text-[10px]">
                          {rate}%
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-serif-luxury text-sm font-bold text-emerald-600 dark:text-emerald-400">
                        +{formatRupiah(comm)}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2.5 py-0.5 rounded-full font-semibold capitalize text-[10px] ${
                          ord.status === 'verified' || ord.status === 'completed'
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
                        }`}>
                          {ord.status === 'completed' ? 'Cair / Selesai' : ord.status === 'verified' ? 'Disetujui' : 'Menunggu Sinkron'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </DashboardLayoutShell>
  );
}
