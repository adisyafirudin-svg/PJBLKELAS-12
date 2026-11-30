"use client";

import React, { useState, useEffect } from "react";
import { DashboardLayoutShell } from "@/components/dashboard/DashboardLayoutShell";
import { Withdrawal } from "@/types/database";
import { fetchWithdrawals, processWithdrawal } from "@/lib/dataStore";
import { formatRupiah, formatDate } from "@/lib/utils";
import { Wallet, CheckCircle, XCircle, Search, ExternalLink, ShieldCheck } from "lucide-react";

export default function AdminWithdrawalsPage() {
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const data = await fetchWithdrawals();
    setWithdrawals(data);
    setLoading(false);
  };

  const handleProcess = async (wtdId: string, status: 'approved' | 'rejected') => {
    let proofUrl: string | undefined;
    let note: string | undefined;

    if (status === 'approved') {
      proofUrl = prompt("URL Bukti Transfer Bank (opsional):", "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500&auto=format&fit=crop&q=80") || undefined;
      note = prompt("Catatan admin untuk affiliate:", "Transfer berhasil via Bank KlikBisnis.") || undefined;
    } else {
      note = prompt("Alasan penolakan pencairan dana:", "Nomor rekening tidak valid atau data bank tidak sesuai.") || undefined;
    }

    await processWithdrawal(wtdId, status, proofUrl, note);
    await loadData();
  };

  const filtered = withdrawals.filter((w) => {
    const bank = w.bank_name.toLowerCase();
    const name = w.bank_account_name.toLowerCase();
    const num = w.bank_account_number.toLowerCase();
    return bank.includes(search.toLowerCase()) || name.includes(search.toLowerCase()) || num.includes(search.toLowerCase());
  });

  return (
    <DashboardLayoutShell role="admin">
      <div className="space-y-6 max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-charcoal dark:text-white">
              Manajemen Pencairan Dana (Payout)
            </h1>
            <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-0.5">
              Proses permintaan withdrawal komisi creator ke rekening bank lokal & e-wallet.
            </p>
          </div>
        </div>

        {/* Withdrawal Table */}
        <div className="bg-white dark:bg-[#1D171D] rounded-3xl border border-softPink/25 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-cream/60 dark:bg-[#140F14] border-b border-softPink/20 text-charcoal/60 dark:text-cream/60 uppercase tracking-wider font-semibold">
                  <th className="py-3.5 px-4">Tanggal & ID</th>
                  <th className="py-3.5 px-4">Affiliate</th>
                  <th className="py-3.5 px-4">Rekening Tujuan</th>
                  <th className="py-3.5 px-4">Nominal Penarikan</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Bukti / Catatan</th>
                  <th className="py-3.5 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-softPink/15">
                {filtered.map((wtd) => (
                  <tr key={wtd.id} className="hover:bg-softPink/5 transition-colors">
                    <td className="py-3.5 px-4">
                      <p className="font-bold text-charcoal dark:text-white">{formatDate(wtd.created_at)}</p>
                      <span className="text-[10px] text-charcoal/50 dark:text-cream/50 font-mono">{wtd.id}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-bold text-charcoal dark:text-white">
                        {wtd.affiliate?.profile?.full_name || "Affiliate Partner"}
                      </p>
                      <span className="text-[10px] text-dustyRose font-mono">
                        {wtd.affiliate?.referral_code}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-charcoal dark:text-white">
                        Bank {wtd.bank_name} - {wtd.bank_account_number}
                      </p>
                      <span className="text-[10px] text-charcoal/60 dark:text-cream/60">
                        a.n. {wtd.bank_account_name}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-serif-luxury text-base font-bold text-charcoal dark:text-white">
                      {formatRupiah(wtd.amount)}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full font-semibold capitalize text-[10px] ${
                        wtd.status === 'approved'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : wtd.status === 'pending'
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {wtd.status === 'approved' ? 'Ditransfer' : wtd.status === 'pending' ? 'Menunggu Transfer' : 'Ditolak'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 max-w-[200px]">
                      {wtd.proof_image_url && (
                        <a
                          href={wtd.proof_image_url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[11px] text-dustyRose hover:underline flex items-center gap-1 font-semibold"
                        >
                          Lihat Bukti Transfer <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      <p className="text-[10px] text-charcoal/60 dark:text-cream/60 truncate mt-0.5">
                        {wtd.admin_note || "-"}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {wtd.status === 'pending' ? (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleProcess(wtd.id, 'approved')}
                            className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[10px] flex items-center gap-1"
                          >
                            <CheckCircle className="w-3.5 h-3.5" /> Transfer
                          </button>
                          <button
                            onClick={() => handleProcess(wtd.id, 'rejected')}
                            className="px-2.5 py-1 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 font-semibold text-[10px]"
                          >
                            Tolak
                          </button>
                        </div>
                      ) : (
                        <span className="text-[10px] text-charcoal/40">Selesai</span>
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
