"use client";

import React, { useState, useEffect } from "react";
import { DashboardLayoutShell } from "@/components/dashboard/DashboardLayoutShell";
import {
  Users,
  ShoppingBag,
  DollarSign,
  Sparkles,
} from "lucide-react";
import { formatRupiah } from "@/lib/utils";
import { fetchProducts, fetchAffiliates, fetchOrders } from "@/lib/dataStore";
import { Affiliate, Order, Product } from "@/types/database";

export default function AdminDashboardPage() {
  const [timeFilter, setTimeFilter] = useState<"week" | "month" | "year">("year");
  const [products, setProducts] = useState<Product[]>([]);
  const [affiliates, setAffiliates] = useState<Affiliate[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    async function load() {
      const [prods, affs, ords] = await Promise.all([
        fetchProducts(),
        fetchAffiliates(),
        fetchOrders(),
      ]);
      setProducts(prods);
      setAffiliates(affs);
      setOrders(ords);
    }
    load();
  }, []);

  const totalRevenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((acc, o) => acc + (o.amount || 0), 0);

  const todayStr = new Date().toISOString().slice(0, 10);
  const todayOrdersCount = orders.filter((o) =>
    o.created_at?.startsWith(todayStr)
  ).length;

  const topProducts = products.slice(0, 5).map((p) => {
    const productOrders = orders.filter((o) => o.product_id === p.id && o.status !== "cancelled");
    const revenue = productOrders.reduce((sum, o) => sum + (o.amount || 0), 0);
    return {
      name: p.name,
      units: productOrders.length,
      revenue,
      img: p.images?.[0] || "/images/logo.png",
    };
  });

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthlyTotals = months.map((_, idx) => {
    return orders
      .filter((o) => new Date(o.created_at).getMonth() === idx && o.status !== "cancelled")
      .reduce((sum, o) => sum + (o.amount || 0), 0);
  });
  const maxMonthly = Math.max(...monthlyTotals, 1);

  const monthlyData = months.map((month, idx) => {
    const val = monthlyTotals[idx];
    const pct = val > 0 ? Math.max(12, Math.round((val / maxMonthly) * 100)) : 4;
    return {
      month,
      height: `${pct}%`,
      value: formatRupiah(val),
      hasData: val > 0,
    };
  });

  return (
    <DashboardLayoutShell role="admin">
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-charcoal dark:text-white">
              Welcome Back, Admin!
            </h1>
            <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-0.5">
              Berikut ringkasan performa penjualan fashion dan ekosistem affiliate OOTDGrils hari ini.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Sistem Online & Terhubung
            </span>
          </div>
        </div>

        {/* 4 Top Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Revenue */}
          <div className="bg-white dark:bg-[#1D171D] p-5 rounded-3xl border border-softPink/25 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between text-xs mb-3">
              <span className="text-charcoal/60 dark:text-cream/60 font-medium">Total Omset Penjualan</span>
              <div className="w-8 h-8 rounded-full bg-amber-50 dark:bg-amber-950/30 text-amber-600 flex items-center justify-center">
                <DollarSign className="w-4 h-4" />
              </div>
            </div>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-charcoal dark:text-white">
              {formatRupiah(totalRevenue)}
            </h3>
            <p className="text-[11px] text-charcoal/50 dark:text-cream/50 mt-2">
              Dari {orders.length} pesanan tercatat
            </p>
          </div>

          {/* Card 2: Affiliates */}
          <div className="bg-white dark:bg-[#1D171D] p-5 rounded-3xl border border-softPink/25 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between text-xs mb-3">
              <span className="text-charcoal/60 dark:text-cream/60 font-medium">Total Affiliate Terdaftar</span>
              <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-950/30 text-blue-600 flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
            </div>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-charcoal dark:text-white">
              {affiliates.length} Creator
            </h3>
            <p className="text-[11px] text-charcoal/50 dark:text-cream/50 mt-2">
              {affiliates.filter((a) => a.status === "pending").length} menunggu persetujuan
            </p>
          </div>

          {/* Card 3: Total Orders */}
          <div className="bg-white dark:bg-[#1D171D] p-5 rounded-3xl border border-softPink/25 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between text-xs mb-3">
              <span className="text-charcoal/60 dark:text-cream/60 font-medium">Total Pesanan Tercatat</span>
              <div className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 flex items-center justify-center">
                <ShoppingBag className="w-4 h-4" />
              </div>
            </div>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-charcoal dark:text-white">
              {orders.length} Order
            </h3>
            <p className="text-[11px] text-charcoal/50 dark:text-cream/50 mt-2">
              {orders.filter((o) => o.status === "pending").length} menunggu verifikasi
            </p>
          </div>

          {/* Card 4: New Sales Today */}
          <div className="bg-white dark:bg-[#1D171D] p-5 rounded-3xl border border-softPink/25 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between text-xs mb-3">
              <span className="text-charcoal/60 dark:text-cream/60 font-medium">Penjualan Hari Ini</span>
              <div className="w-8 h-8 rounded-full bg-purple-50 dark:bg-purple-950/30 text-purple-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
            </div>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-charcoal dark:text-white">
              {todayOrdersCount} Transaksi
            </h3>
            <p className="text-[11px] text-charcoal/50 dark:text-cream/50 mt-2">
              {products.length} produk aktif di katalog
            </p>
          </div>
        </div>

        {/* Middle Row: Sales Performance Bar Chart & Top Performing Products */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Sales Performance Chart */}
          <div className="lg:col-span-8 bg-white dark:bg-[#1D171D] p-6 rounded-3xl border border-softPink/25 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-serif-luxury text-xl font-bold text-charcoal dark:text-white">
                  Sales Performance
                </h3>
                <p className="text-xs text-charcoal/60 dark:text-cream/60">
                  Grafik Penjualan Bulanan
                </p>
              </div>

              <div className="flex items-center p-1 rounded-xl bg-cream dark:bg-charcoal border border-softPink/20 text-xs">
                {(["week", "month", "year"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTimeFilter(t)}
                    className={`px-3 py-1 rounded-lg font-medium capitalize transition-all ${
                      timeFilter === t
                        ? "bg-dustyRose text-white shadow-sm"
                        : "text-charcoal/60 dark:text-cream/60 hover:text-dustyRose"
                    }`}
                  >
                    {t === "year" ? "Tahun" : t === "month" ? "Bulan" : "Minggu"}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative h-64 pt-6 flex items-end justify-between gap-2 border-b border-softPink/20 pb-4">
              {monthlyData.map((d, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group relative h-full justify-end">
                  <div
                    style={{ height: d.height }}
                    title={`${d.month}: ${d.value}`}
                    className={`w-full max-w-[28px] rounded-t-xl transition-all duration-300 ${
                      d.hasData
                        ? "bg-gradient-to-t from-purple-600 via-pink-500 to-dustyRose shadow-md shadow-dustyRose/30"
                        : "bg-softPink/20"
                    }`}
                  />
                  <span className="text-[11px] font-medium text-charcoal/50 dark:text-cream/50">
                    {d.month}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 text-xs text-charcoal/60 dark:text-cream/60">
              <span>Total Omset: {formatRupiah(totalRevenue)}</span>
              <span className="font-bold text-dustyRose">Data Real-time</span>
            </div>
          </div>

          {/* Top Performing Products */}
          <div className="lg:col-span-4 bg-white dark:bg-[#1D171D] p-6 rounded-3xl border border-softPink/25 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif-luxury text-xl font-bold text-charcoal dark:text-white">
                  Top Performing Product
                </h3>
              </div>

              {topProducts.length === 0 ? (
                <div className="py-12 text-center text-xs text-charcoal/50 dark:text-cream/50">
                  Belum ada produk terdaftar. Tambahkan produk pertama melalui menu Manajemen Produk.
                </div>
              ) : (
                <div className="space-y-3.5">
                  {topProducts.map((p, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-3 p-2.5 rounded-2xl hover:bg-softPink/10 transition-colors">
                      <img
                        src={p.img}
                        alt={p.name}
                        className="w-10 h-10 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-charcoal dark:text-white truncate">
                          {p.name}
                        </p>
                        <p className="text-[11px] text-charcoal/50 dark:text-cream/50">
                          {p.units} terjual
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold text-dustyRose block">
                          {formatRupiah(p.revenue)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-softPink/15 text-center">
              <a href="/dashboard/admin/products" className="text-xs font-semibold text-dustyRose hover:underline">
                Kelola Semua Produk →
              </a>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayoutShell>
  );
}
