"use client";

import React, { useState } from "react";
import { DashboardLayoutShell } from "@/components/dashboard/DashboardLayoutShell";
import { useAuth } from "@/context/AuthContext";
import { User, Mail, MessageCircle, FileText, CheckCircle2, Sparkles, Building2 } from "lucide-react";

export default function AffiliateProfilePage() {
  const { user, affiliateData, updateProfile } = useAuth();

  const [fullName, setFullName] = useState(user?.full_name || "Alya Putri (John Doe)");
  const [username, setUsername] = useState(user?.username || "alyaputri");
  const [whatsapp, setWhatsapp] = useState(user?.whatsapp || "+6287899887766");
  const [bio, setBio] = useState(user?.bio || "Fashion Creator & Daily OOTD Stylist. Sharing feminine & modest fashion inspo on TikTok @ootdgrils.id");
  const [avatarUrl, setAvatarUrl] = useState(user?.avatar_url || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80");

  const [bankName, setBankName] = useState(user?.bank_name || "BCA");
  const [bankAccountNumber, setBankAccountNumber] = useState(user?.bank_account_number || "8820194851");
  const [bankAccountName, setBankAccountName] = useState(user?.bank_account_name || "Alya Putri");

  const [saved, setSaved] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile({
      full_name: fullName,
      username,
      whatsapp,
      bio,
      avatar_url: avatarUrl,
      bank_name: bankName,
      bank_account_number: bankAccountNumber,
      bank_account_name: bankAccountName,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <DashboardLayoutShell role="affiliate">
      <div className="space-y-6 max-w-4xl mx-auto">
        
        {/* Header */}
        <div>
          <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-charcoal dark:text-white">
            Pengaturan Profil & Rekening
          </h1>
          <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-0.5">
            Perbarui data diri, foto profil, dan rekening default untuk pencairan komisi.
          </p>
        </div>

        {saved && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Perubahan profil berhasil disimpan!</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6">
          
          {/* Card 1: Informasi Kreator */}
          <div className="bg-white dark:bg-[#1D171D] p-6 sm:p-8 rounded-3xl border border-softPink/25 shadow-sm space-y-4">
            <h3 className="font-serif-luxury text-xl font-bold text-charcoal dark:text-white mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-dustyRose" />
              Identitas Creator
            </h3>

            <div className="flex items-center gap-5 pb-4 border-b border-softPink/15">
              <img
                src={avatarUrl}
                alt=""
                className="w-16 h-16 rounded-full object-cover ring-2 ring-dustyRose shrink-0"
              />
              <div className="flex-1">
                <label className="text-xs font-semibold block mb-1">URL Foto Profil:</label>
                <input
                  type="url"
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold block mb-1">Nama Lengkap:</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                />
              </div>

              <div>
                <label className="text-xs font-semibold block mb-1">Username TikTok / ID:</label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold block mb-1">Email:</label>
                <input
                  type="email"
                  disabled
                  value={user?.email || "affiliate@ootdgrils.id"}
                  className="w-full px-3.5 py-2.5 text-xs bg-cream/50 dark:bg-charcoal/50 border border-softPink/20 rounded-xl opacity-70 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="text-xs font-semibold block mb-1">Nomor WhatsApp Aktif:</label>
                <input
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold block mb-1">Bio / Deskripsi Niche Fashion:</label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
              />
            </div>
          </div>

          {/* Card 2: Informasi Rekening Default */}
          <div className="bg-white dark:bg-[#1D171D] p-6 sm:p-8 rounded-3xl border border-softPink/25 shadow-sm space-y-4">
            <h3 className="font-serif-luxury text-xl font-bold text-charcoal dark:text-white mb-2 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-dustyRose" />
              Rekening Pencairan Default
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold block mb-1">Nama Bank / E-Wallet:</label>
                <input
                  type="text"
                  required
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                />
              </div>

              <div>
                <label className="text-xs font-semibold block mb-1">Nomor Rekening:</label>
                <input
                  type="text"
                  required
                  value={bankAccountNumber}
                  onChange={(e) => setBankAccountNumber(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                />
              </div>

              <div>
                <label className="text-xs font-semibold block mb-1">Nama Pemilik Rekening:</label>
                <input
                  type="text"
                  required
                  value={bankAccountName}
                  onChange={(e) => setBankAccountName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-8 py-3 rounded-2xl bg-dustyRose hover:bg-softPink text-white hover:text-charcoal text-xs font-bold uppercase tracking-wider transition-all shadow-md"
            >
              Simpan Perubahan Profil
            </button>
          </div>

        </form>

      </div>
    </DashboardLayoutShell>
  );
}
