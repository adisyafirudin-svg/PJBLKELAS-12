"use client";

import React, { useState, useEffect } from "react";
import { DashboardLayoutShell } from "@/components/dashboard/DashboardLayoutShell";
import { Affiliate } from "@/types/database";
import { fetchAffiliates, updateAffiliateStatus } from "@/lib/dataStore";
import { formatRupiah } from "@/lib/utils";
import { Users, CheckCircle, XCircle, Search, ShieldAlert, Sparkles, Filter } from "lucide-react";

export default function AdminAffiliatesPage() {
  const [affiliates, setAffiliates] = useState<Affiliate[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const data = await fetchAffiliates();
    setAffiliates(data);
    setLoading(false);
  };

  const handleStatusChange = async (id: string, newStatus: 'approved' | 'rejected' | 'inactive') => {
    await updateAffiliateStatus(id, newStatus);
    await loadData();
  };

  const filtered = affiliates.filter((aff) => {
    const matchStatus = statusFilter === "all" || aff.status === statusFilter;
    const name = aff.profile?.full_name || "";
    const username = aff.profile?.username || "";
    const code = aff.referral_code || "";
    const matchSearch =
      name.toLowerCase().includes(search.toLowerCase()) ||
      username.toLowerCase().includes(search.toLowerCase()) ||
      code.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const pendingCount = affiliates.filter(a => a.status === 'pending').length;

  return (
    <DashboardLayoutShell role="admin">
      <div className="space-y-6 max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-charcoal dark:text-white">
              Manajemen Affiliate Partner
            </h1>
            <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-0.5">
              Tinjau permohonan affiliate baru, atur tier keanggotaan, dan pantau performa penjualan mitra.
            </p>
          </div>

          {pendingCount > 0 && (
            <div className="px-3.5 py-1.5 rounded-2xl bg-amber-100 dark:bg-amber-950/40 border border-amber-300 text-amber-800 dark:text-amber-300 text-xs font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              <span>{pendingCount} Permohonan Menunggu Verifikasi</span>
            </div>
          )}
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white dark:bg-[#1D171D] p-4 rounded-3xl border border-softPink/25 shadow-sm space-y-3 sm:space-y-0 sm:flex sm:items-center sm:justify-between gap-4">
          
          <div className="flex items-center gap-2 overflow-x-auto">
            {[
              { label: "Semua", value: "all" },
              { label: `Menunggu (${pendingCount})`, value: "pending" },
              { label: "Disetujui", value: "approved" },
              { label: "Ditolak / Nonaktif", value: "inactive" },
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => setStatusFilter(tab.value)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                  statusFilter === tab.value
                    ? "bg-dustyRose text-white shadow-sm"
                    : "bg-cream dark:bg-[#140F14] text-charcoal/70 dark:text-cream/70 hover:text-dustyRose"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative max-w-xs w-full">
            <Search className="w-4 h-4 text-charcoal/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari nama, username, kode..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-cream dark:bg-[#140F14] border border-softPink/25 rounded-xl focus:outline-none focus:border-dustyRose"
            />
          </div>
        </div>

        {/* Affiliate Table */}
        <div className="bg-white dark:bg-[#1D171D] rounded-3xl border border-softPink/25 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-cream/60 dark:bg-[#140F14] border-b border-softPink/20 text-charcoal/60 dark:text-cream/60 uppercase tracking-wider font-semibold">
                  <th className="py-3.5 px-4">Affiliate</th>
                  <th className="py-3.5 px-4">Kode Referral</th>
                  <th className="py-3.5 px-4">Tier</th>
                  <th className="py-3.5 px-4">Total Klik</th>
                  <th className="py-3.5 px-4">Pesanan</th>
                  <th className="py-3.5 px-4">Total Komisi</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Verifikasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-softPink/15">
                {filtered.map((aff) => (
                  <tr key={aff.id} className="hover:bg-softPink/5 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-softPink text-white font-bold flex items-center justify-center shrink-0 overflow-hidden">
                          {aff.profile?.avatar_url ? (
                            <img src={aff.profile.avatar_url} alt="" className="w-full h-full object-cover" />
                          ) : (
                            (aff.profile?.full_name || "A").charAt(0)
                          )}
                        </div>
                        <div>
                          <p className="font-bold text-charcoal dark:text-white">
                            {aff.profile?.full_name}
                          </p>
                          <span className="text-[10px] text-charcoal/50 dark:text-cream/50">
                            @{aff.profile?.username} • {aff.profile?.whatsapp || "No WA"}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-dustyRose">
                      {aff.referral_code}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                        aff.tier === 'Diamond' 
                          ? 'bg-cyan-100 text-cyan-800 dark:bg-cyan-950/40 dark:text-cyan-300'
                          : aff.tier === 'Gold'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                          : 'bg-charcoal/10 text-charcoal/70'
                      }`}>
                        💎 {aff.tier}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-medium">{aff.total_clicks.toLocaleString()}</td>
                    <td className="py-3.5 px-4 font-medium">{aff.total_orders}</td>
                    <td className="py-3.5 px-4 font-bold text-emerald-600 dark:text-emerald-400">
                      {formatRupiah(aff.total_commission)}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full font-semibold capitalize text-[10px] ${
                        aff.status === 'approved'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : aff.status === 'pending'
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
                          : 'bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-300'
                      }`}>
                        {aff.status === 'approved' ? 'Disetujui' : aff.status === 'pending' ? 'Menunggu' : 'Nonaktif'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {aff.status === 'pending' ? (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleStatusChange(aff.id, 'approved')}
                            className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[10px] flex items-center gap-1 transition-colors"
                          >
                            <CheckCircle className="w-3.5 h-3.5" /> Setujui
                          </button>
                          <button
                            onClick={() => handleStatusChange(aff.id, 'rejected')}
                            className="px-2.5 py-1 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 font-semibold text-[10px] flex items-center gap-1 transition-colors"
                          >
                            <XCircle className="w-3.5 h-3.5" /> Tolak
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleStatusChange(aff.id, aff.status === 'approved' ? 'inactive' : 'approved')}
                          className="text-[10px] font-semibold text-charcoal/60 dark:text-cream/60 hover:text-dustyRose hover:underline"
                        >
                          {aff.status === 'approved' ? 'Nonaktifkan' : 'Aktifkan Kembali'}
                        </button>
                      )}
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
