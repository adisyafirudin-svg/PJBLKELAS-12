"use client";

import React, { useState, useEffect } from "react";
import { DashboardLayoutShell } from "@/components/dashboard/DashboardLayoutShell";
import { Order } from "@/types/database";
import { fetchOrders, verifyOrder } from "@/lib/dataStore";
import { formatRupiah, formatDate } from "@/lib/utils";
import { Receipt, CheckCircle, XCircle, Search, ExternalLink, Sparkles } from "lucide-react";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const data = await fetchOrders();
    setOrders(data);
    setLoading(false);
  };

  const handleVerify = async (orderId: string, status: 'verified' | 'completed' | 'cancelled') => {
    const note = prompt("Catatan verifikasi (opsional):", "Diverifikasi via laporan transaksi TikTok Shop / Shopee Partner");
    await verifyOrder(orderId, status, note || undefined);
    await loadData();
  };

  const filtered = orders.filter((o) => {
    const matchStatus = filterStatus === "all" || o.status === filterStatus;
    const num = o.order_number.toLowerCase();
    const cust = o.customer_name.toLowerCase();
    const prod = o.product?.name.toLowerCase() || "";
    const matchSearch = num.includes(search.toLowerCase()) || cust.includes(search.toLowerCase()) || prod.includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <DashboardLayoutShell role="admin">
      <div className="space-y-6 max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-charcoal dark:text-white">
              Verifikasi Transaksi & Komisi
            </h1>
            <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-0.5">
              Cek pesanan dari TikTok Shop & Shopee, verifikasi atribusi referral, dan cairkan komisi affiliate.
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white dark:bg-[#1D171D] p-4 rounded-3xl border border-softPink/25 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto">
            {["all", "pending", "verified", "completed", "cancelled"].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium capitalize whitespace-nowrap transition-all ${
                  filterStatus === st
                    ? "bg-dustyRose text-white shadow-sm"
                    : "bg-cream dark:bg-[#140F14] text-charcoal/70 dark:text-cream/70 hover:text-dustyRose"
                }`}
              >
                {st === "all" ? "Semua Status" : st}
              </button>
            ))}
          </div>

          <div className="relative max-w-xs w-full">
            <Search className="w-4 h-4 text-charcoal/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari no. order atau pembeli..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-cream dark:bg-[#140F14] border border-softPink/25 rounded-xl focus:outline-none focus:border-dustyRose"
            />
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white dark:bg-[#1D171D] rounded-3xl border border-softPink/25 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-cream/60 dark:bg-[#140F14] border-b border-softPink/20 text-charcoal/60 dark:text-cream/60 uppercase tracking-wider font-semibold">
                  <th className="py-3.5 px-4">No. Order & Tanggal</th>
                  <th className="py-3.5 px-4">Produk Fashion</th>
                  <th className="py-3.5 px-4">Affiliate Terkait</th>
                  <th className="py-3.5 px-4">Nilai Transaksi</th>
                  <th className="py-3.5 px-4">Komisi (Estimasi)</th>
                  <th className="py-3.5 px-4">Platform</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Aksi Verifikasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-softPink/15">
                {filtered.map((ord) => {
                  const comm = ord.product ? Math.round((ord.amount * ord.product.commission_rate) / 100) : 0;
                  return (
                    <tr key={ord.id} className="hover:bg-softPink/5 transition-colors">
                      <td className="py-3.5 px-4">
                        <p className="font-mono font-bold text-charcoal dark:text-white">{ord.order_number}</p>
                        <span className="text-[10px] text-charcoal/50 dark:text-cream/50">
                          {formatDate(ord.created_at)} • Pembeli: {ord.customer_name}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-charcoal dark:text-white line-clamp-1">
                          {ord.product?.name || "Busana Fashion"}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-dustyRose">
                        {ord.affiliate?.referral_code || "Direct (Tanpa Referral)"}
                      </td>
                      <td className="py-3.5 px-4 font-bold">{formatRupiah(ord.amount)}</td>
                      <td className="py-3.5 px-4 font-bold text-emerald-600 dark:text-emerald-400">
                        +{formatRupiah(comm)}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded-md bg-softPink/20 text-dustyRose font-medium text-[10px]">
                          {ord.marketplace}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2 py-0.5 rounded-full font-semibold capitalize text-[10px] ${
                          ord.status === 'verified' || ord.status === 'completed'
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                            : ord.status === 'pending'
                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {ord.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        {ord.status === 'pending' ? (
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => handleVerify(ord.id, 'verified')}
                              className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[10px] flex items-center gap-1"
                            >
                              <CheckCircle className="w-3.5 h-3.5" /> Verifikasi
                            </button>
                            <button
                              onClick={() => handleVerify(ord.id, 'cancelled')}
                              className="px-2.5 py-1 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 font-semibold text-[10px]"
                            >
                              Tolak
                            </button>
                          </div>
                        ) : (
                          <span className="text-[10px] text-charcoal/40 dark:text-cream/40">Telah Diverifikasi</span>
                        )}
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
