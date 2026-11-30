"use client";

import React, { useState, useEffect } from "react";
import { DashboardLayoutShell } from "@/components/dashboard/DashboardLayoutShell";
import { useAuth } from "@/context/AuthContext";
import { formatRupiah, formatDate } from "@/lib/utils";
import { fetchWithdrawals, requestWithdrawal } from "@/lib/dataStore";
import { Withdrawal } from "@/types/database";
import { Wallet, ArrowUpRight, CheckCircle2, Clock, AlertCircle, ShieldCheck } from "lucide-react";

export default function AffiliateWithdrawalPage() {
  const { user, affiliateData } = useAuth();
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [amount, setAmount] = useState<number>(1000000);
  const [bankName, setBankName] = useState<string>("BCA");
  const [accountNumber, setAccountNumber] = useState<string>("8820194851");
  const [accountName, setAccountName] = useState<string>(user?.full_name || "Alya Putri");

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const availableBalance = affiliateData?.available_balance ?? 24873000;

  useEffect(() => {
    loadData();
  }, [affiliateData]);

  const loadData = async () => {
    const data = await fetchWithdrawals();
    // Filter for current affiliate
    setWithdrawals(data.filter(w => w.affiliate_id === "aff-1" || w.affiliate_id === affiliateData?.id));
  };

  const handleWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    if (amount > availableBalance) {
      setErrorMsg("Nominal penarikan melebihi saldo komisi yang tersedia.");
      setLoading(false);
      return;
    }

    if (amount < 50000) {
      setErrorMsg("Minimal penarikan komisi adalah Rp 50.000.");
      setLoading(false);
      return;
    }

    try {
      await requestWithdrawal({
        affiliateId: affiliateData?.id || "aff-1",
        amount,
        bankName,
        accountNumber,
        accountName,
      });

      setSuccessMsg(`Permohonan penarikan Rp ${amount.toLocaleString('id-ID')} berhasil diajukan! Admin akan memproses ke rekening ${bankName} Anda.`);
      await loadData();
    } catch (err: any) {
      setErrorMsg(err.message || "Gagal mengajukan penarikan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayoutShell role="affiliate">
      <div className="space-y-6 max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-charcoal dark:text-white">
              Penarikan Dana (Withdrawal)
            </h1>
            <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-0.5">
              Cairkan saldo komisimu langsung ke rekening bank lokal atau dompet digital.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Form (lg:col-span-5) */}
          <div className="lg:col-span-5 bg-white dark:bg-[#1D171D] p-6 sm:p-8 rounded-3xl border border-softPink/25 shadow-sm space-y-5">
            
            {/* Saldo summary */}
            <div className="p-5 rounded-2xl bg-gradient-to-tr from-dustyRose to-softPink text-white shadow-md">
              <span className="text-xs uppercase tracking-wider font-semibold opacity-90 block">
                Saldo Tersedia untuk Ditarik
              </span>
              <h2 className="font-serif-luxury text-3xl font-bold mt-1">
                {formatRupiah(availableBalance)}
              </h2>
            </div>

            {successMsg && (
              <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 text-emerald-700 dark:text-emerald-300 text-xs flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}

            {errorMsg && (
              <div className="p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-300 text-red-600 dark:text-red-400 text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleWithdraw} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                  Pilih Bank / E-Wallet Tujuan:
                </label>
                <select
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                >
                  <option value="BCA">Bank BCA</option>
                  <option value="Mandiri">Bank Mandiri</option>
                  <option value="BRI">Bank BRI</option>
                  <option value="BNI">Bank BNI</option>
                  <option value="BSI">Bank Syariah Indonesia (BSI)</option>
                  <option value="GoPay">GoPay</option>
                  <option value="OVO">OVO</option>
                  <option value="ShopeePay">ShopeePay</option>
                  <option value="Dana">DANA</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                  Nomor Rekening / No. HP:
                </label>
                <input
                  type="text"
                  required
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                  Nama Pemilik Rekening:
                </label>
                <input
                  type="text"
                  required
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1">
                  Nominal Penarikan (IDR):
                </label>
                <input
                  type="number"
                  step="50000"
                  min="50000"
                  max={availableBalance}
                  required
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose font-bold"
                />
                <span className="text-[10px] text-charcoal/50 dark:text-cream/50 mt-1 block">
                  Minimal Rp 50.000 (Bebas biaya admin antar bank)
                </span>
              </div>

              <button
                type="submit"
                disabled={loading || availableBalance < 50000}
                className="w-full py-3.5 rounded-2xl bg-charcoal dark:bg-white text-white dark:text-charcoal hover:bg-dustyRose dark:hover:bg-softPink dark:hover:text-charcoal text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-50"
              >
                <Wallet className="w-4 h-4" />
                <span>{loading ? "Memproses..." : "Ajukan Pencairan Sekarang"}</span>
              </button>
            </form>

          </div>

          {/* Right Riwayat Penarikan (lg:col-span-7) */}
          <div className="lg:col-span-7 bg-white dark:bg-[#1D171D] p-6 sm:p-8 rounded-3xl border border-softPink/25 shadow-sm space-y-4">
            <h3 className="font-serif-luxury text-xl font-bold text-charcoal dark:text-white">
              Riwayat Pencairan Dana
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-cream/60 dark:bg-[#140F14] border-b border-softPink/20 text-charcoal/60 dark:text-cream/60 uppercase tracking-wider font-semibold">
                    <th className="py-3 px-4">Tanggal</th>
                    <th className="py-3 px-4">Rekening Tujuan</th>
                    <th className="py-3 px-4">Nominal</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Catatan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-softPink/15">
                  {withdrawals.map((w) => (
                    <tr key={w.id} className="hover:bg-softPink/5 transition-colors">
                      <td className="py-3.5 px-4">{formatDate(w.created_at)}</td>
                      <td className="py-3.5 px-4">
                        <p className="font-bold text-charcoal dark:text-white">{w.bank_name}</p>
                        <span className="text-[10px] text-charcoal/50 dark:text-cream/50">
                          {w.bank_account_number} ({w.bank_account_name})
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-serif-luxury text-sm font-bold text-charcoal dark:text-white">
                        {formatRupiah(w.amount)}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2.5 py-0.5 rounded-full font-semibold capitalize text-[10px] ${
                          w.status === 'approved'
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                            : w.status === 'pending'
                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {w.status === 'approved' ? 'Berhasil Ditransfer' : w.status === 'pending' ? 'Diproses Admin' : 'Ditolak'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right text-[10px] text-charcoal/60 dark:text-cream/60">
                        {w.admin_note || "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>

        </div>

      </div>
    </DashboardLayoutShell>
  );
}
