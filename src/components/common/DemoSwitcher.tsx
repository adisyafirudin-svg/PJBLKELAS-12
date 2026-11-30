"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { UserRole } from "@/types/database";
import { Shield, Sparkles, UserCheck, Clock, UserX, ChevronUp, ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";

export function DemoSwitcher() {
  const { user, role, loginAsDemo, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="bg-white/95 dark:bg-[#251E25]/95 backdrop-blur-md rounded-2xl shadow-2xl border border-dustyRose/30 p-2 transition-all">
        {/* Toggle bar */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-charcoal dark:text-cream hover:text-dustyRose transition-colors"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Role Aktif:</span>
          <span className="font-bold text-dustyRose">
            {role === "admin" ? "🛡️ Admin" : role === "affiliate" ? "💎 Affiliate" : "👤 Pengunjung"}
          </span>
          {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
        </button>

        {/* Dropdown Options */}
        {isOpen && (
          <div className="mt-2 pt-2 border-t border-softPink/20 flex flex-col gap-1.5 min-w-[210px] animate-fade-in">
            <p className="text-[10px] uppercase font-bold tracking-wider text-charcoal/50 dark:text-cream/50 px-2">
              Uji Coba Cepat (Demo Mode):
            </p>

            <button
              onClick={() => {
                loginAsDemo("admin");
                router.push("/dashboard/admin");
                setIsOpen(false);
              }}
              className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-xl hover:bg-softPink/20 text-charcoal dark:text-cream text-left transition-colors"
            >
              <Shield className="w-3.5 h-3.5 text-purple-600" />
              <div>
                <p className="font-semibold">Masuk: Admin (Fazil)</p>
                <p className="text-[10px] text-charcoal/60 dark:text-cream/60">Kelola produk, komisi & affiliate</p>
              </div>
            </button>

            <button
              onClick={() => {
                loginAsDemo("affiliate");
                router.push("/dashboard/affiliate");
                setIsOpen(false);
              }}
              className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-xl hover:bg-softPink/20 text-charcoal dark:text-cream text-left transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-dustyRose" />
              <div>
                <p className="font-semibold">Masuk: Affiliate Diamond</p>
                <p className="text-[10px] text-charcoal/60 dark:text-cream/60">Saldo Rp 24.8M & link generator</p>
              </div>
            </button>

            <button
              onClick={() => {
                logout();
                router.push("/");
                setIsOpen(false);
              }}
              className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-xl hover:bg-red-50 dark:hover:bg-red-950/30 text-red-600 text-left transition-colors"
            >
              <UserX className="w-3.5 h-3.5" />
              <div>
                <p className="font-semibold">Sebagai Pengunjung (Guest)</p>
                <p className="text-[10px] opacity-75">Tampilan publik umum</p>
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
