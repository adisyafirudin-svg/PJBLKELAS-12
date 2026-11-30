"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Users, 
  Receipt, 
  Wallet, 
  Link as LinkIcon, 
  BarChart3, 
  FileText, 
  UserCircle, 
  Sparkles, 
  LogOut, 
  Sun, 
  Moon, 
  Bell, 
  Menu, 
  X, 
  Search,
  ExternalLink,
  ChevronRight,
  Shield,
  ShieldAlert,
  Lock,
  ArrowRight
} from "lucide-react";
import { NotificationDropdown } from "@/components/common/NotificationDropdown";

interface DashboardLayoutShellProps {
  children: React.ReactNode;
  role: "admin" | "affiliate";
}

export function DashboardLayoutShell({ children, role }: DashboardLayoutShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, affiliateData, isLoading, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const adminNavItems = [
    { label: "Dashboard", href: "/dashboard/admin", icon: LayoutDashboard },
    { label: "Manajemen Produk", href: "/dashboard/admin/products", icon: ShoppingBag },
    { label: "Manajemen Affiliate", href: "/dashboard/admin/affiliates", icon: Users },
    { label: "Verifikasi Transaksi", href: "/dashboard/admin/orders", icon: Receipt },
    { label: "Pencairan Dana", href: "/dashboard/admin/withdrawals", icon: Wallet },
  ];

  const affiliateNavItems = [
    { label: "Overview", href: "/dashboard/affiliate", icon: LayoutDashboard },
    { label: "Affiliate Link", href: "/dashboard/affiliate/links", icon: LinkIcon },
    { label: "Analitik Performa", href: "/dashboard/affiliate/analytics", icon: BarChart3 },
    { label: "Riwayat Komisi", href: "/dashboard/affiliate/commission", icon: FileText },
    { label: "Penarikan Dana", href: "/dashboard/affiliate/withdrawal", icon: Wallet },
    { label: "Profil & Rekening", href: "/dashboard/affiliate/profile", icon: UserCircle },
  ];

  const navItems = role === "admin" ? adminNavItems : affiliateNavItems;

  const handleLogout = () => {
    logout();
    router.push("/auth/login");
  };

  // 1. Loading State
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F4EFF1] dark:bg-[#140F14] flex flex-col items-center justify-center p-4">
        <div className="w-12 h-12 rounded-full border-4 border-dustyRose border-t-transparent animate-spin mb-4" />
        <p className="font-serif-luxury text-xl font-bold text-charcoal dark:text-white">
          OOTDGrils Affiliate Center
        </p>
        <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-1">
          Memverifikasi sesi & hak akses dashboard...
        </p>
      </div>
    );
  }

  // 2. Unauthenticated Guard
  if (!user) {
    return (
      <div className="min-h-screen bg-[#F4EFF1] dark:bg-[#140F14] flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-white dark:bg-[#1D171D] p-8 rounded-3xl border border-softPink/30 shadow-2xl text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-softPink/20 text-dustyRose flex items-center justify-center mx-auto">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="font-serif-luxury text-2xl font-bold text-charcoal dark:text-white">
            Autentikasi Diperlukan
          </h2>
          <p className="text-xs text-charcoal/60 dark:text-cream/60 leading-relaxed">
            Anda harus masuk ke akun Anda terlebih dahulu untuk mengakses dashboard ini.
          </p>
          <div className="pt-2 flex flex-col gap-2">
            <Link
              href={`/auth/login?redirect=${encodeURIComponent(pathname)}`}
              className="w-full py-3 rounded-2xl bg-dustyRose hover:bg-softPink text-white hover:text-charcoal text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2"
            >
              <span>Masuk Sekarang</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/"
              className="w-full py-2.5 rounded-2xl border border-softPink/40 text-xs font-medium text-charcoal/70 dark:text-cream/70 hover:bg-softPink/10"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 3. Admin Authorization Guard
  if (role === "admin" && user.role !== "admin") {
    return (
      <div className="min-h-screen bg-[#F4EFF1] dark:bg-[#140F14] flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-white dark:bg-[#1D171D] p-8 rounded-3xl border border-red-300 dark:border-red-900 shadow-2xl text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-950/40 text-red-600 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h2 className="font-serif-luxury text-2xl font-bold text-charcoal dark:text-white">
            Akses Ditolak
          </h2>
          <p className="text-xs text-charcoal/60 dark:text-cream/60 leading-relaxed">
            Halaman ini dikhususkan untuk <strong>Administrator OOTDGrils</strong>. Akun Anda saat ini terdaftar sebagai mitra affiliate.
          </p>
          <div className="pt-2 flex flex-col gap-2">
            <Link
              href="/dashboard/affiliate"
              className="w-full py-3 rounded-2xl bg-dustyRose hover:bg-softPink text-white hover:text-charcoal text-xs font-bold uppercase tracking-wider transition-all"
            >
              Buka Dashboard Affiliate Saya
            </Link>
            <Link
              href="/"
              className="w-full py-2.5 rounded-2xl border border-softPink/40 text-xs font-medium text-charcoal/70 dark:text-cream/70 hover:bg-softPink/10"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 4. Pending Affiliate Protection for promotion & withdrawal pages
  const isAffiliatePending = role === "affiliate" && affiliateData?.status === "pending";
  const isRestrictedPage = pathname.includes("/links") || pathname.includes("/withdrawal");

  return (
    <div className="min-h-screen bg-[#F4EFF1] dark:bg-[#140F14] text-charcoal dark:text-cream flex">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-64 bg-white dark:bg-[#1D171D] border-r border-softPink/20 flex-col justify-between p-6 z-20 shrink-0">
        <div>
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 mb-8 group">
            <div className="w-9 h-9 rounded-full overflow-hidden shadow-md shadow-softPink/30 bg-white border border-softPink/30 shrink-0 group-hover:scale-105 transition-transform">
              <Image
                src="/images/logo.png"
                alt="OOTDGrils Logo"
                width={36}
                height={36}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="font-serif-luxury text-xl font-bold tracking-tight text-charcoal dark:text-white leading-none block">
                OOTD<span className="text-dustyRose">Grils</span>
              </span>
              <span className="text-[9px] uppercase tracking-widest text-charcoal/50 dark:text-cream/50 font-bold">
                {role === "admin" ? "Admin Master" : "Affiliate Center"}
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="space-y-1.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-charcoal/40 dark:text-cream/40 px-3 mb-2">
              Menu Navigasi
            </p>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-dustyRose to-softPink text-white shadow-md shadow-dustyRose/25"
                      : "text-charcoal/70 dark:text-cream/70 hover:bg-softPink/15 hover:text-dustyRose"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-dustyRose"}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="pt-6 border-t border-softPink/15 space-y-3">
          <Link
            href="/"
            className="flex items-center justify-between px-3 py-2 text-xs font-medium text-charcoal/60 dark:text-cream/60 hover:text-dustyRose transition-colors rounded-xl hover:bg-softPink/10"
          >
            <span>Lihat Website Publik</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar (Logout)</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="relative w-64 max-w-[80%] bg-white dark:bg-[#1D171D] p-6 flex flex-col justify-between z-10 shadow-2xl">
            <div>
              <div className="flex items-center justify-between mb-6">
                <Link href="/" className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full overflow-hidden shadow-sm bg-white border border-softPink/30 shrink-0">
                    <Image
                      src="/images/logo.png"
                      alt="OOTDGrils Logo"
                      width={32}
                      height={32}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="font-serif-luxury text-xl font-bold">OOTD<span className="text-dustyRose">Grils</span></span>
                </Link>
                <button onClick={() => setSidebarOpen(false)} className="p-1 text-charcoal/60">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold ${
                        isActive
                          ? "bg-dustyRose text-white"
                          : "text-charcoal/70 dark:text-cream/70"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 py-2 text-xs font-medium text-red-500"
            >
              <LogOut className="w-4 h-4" /> Keluar
            </button>
          </div>
        </div>
      )}

      {/* Main Dashboard Workspace */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Top Header Bar */}
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-[#1D171D]/80 backdrop-blur-md border-b border-softPink/20 px-4 sm:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-charcoal/70 dark:text-cream/70 hover:text-dustyRose"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="relative hidden sm:block w-72">
              <Search className="w-4 h-4 text-charcoal/40 dark:text-cream/40 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari transaksi, affiliate, link..."
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-cream dark:bg-[#140F14] border border-softPink/25 rounded-full focus:outline-none focus:border-dustyRose"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-charcoal/70 dark:text-cream/70 hover:bg-softPink/20 rounded-full transition-colors"
            >
              {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            {/* Notification */}
            <NotificationDropdown />

            {/* User Profile Pill */}
            <div className="flex items-center gap-2.5 pl-2 border-l border-softPink/20">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-charcoal dark:text-white leading-tight">
                  {user.full_name}
                </p>
                <p className="text-[10px] text-dustyRose font-semibold">
                  {role === "admin" ? "Super Admin" : `${affiliateData?.tier || "Diamond"} Affiliate`}
                </p>
              </div>
              <div className="w-8 h-8 rounded-full bg-softPink flex items-center justify-center text-xs font-bold text-white overflow-hidden ring-1 ring-dustyRose">
                {user.avatar_url ? (
                  <img src={user.avatar_url} alt="" className="w-full h-full object-cover" />
                ) : (
                  user.full_name.charAt(0)
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content with Pending Check */}
        <main className="p-4 sm:p-8 flex-1">
          {isAffiliatePending && isRestrictedPage ? (
            <div className="max-w-2xl mx-auto my-12 bg-white dark:bg-[#1D171D] p-8 rounded-3xl border border-amber-300 dark:border-amber-800 shadow-xl text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-amber-100 dark:bg-amber-950/40 text-amber-600 flex items-center justify-center mx-auto">
                <Shield className="w-7 h-7" />
              </div>
              <h3 className="font-serif-luxury text-2xl font-bold text-charcoal dark:text-white">
                Akun Menunggu Persetujuan Admin
              </h3>
              <p className="text-xs sm:text-sm text-charcoal/70 dark:text-cream/70 leading-relaxed">
                Sesuai dengan regulasi OOTDGrils, akun affiliate baru harus melalui verifikasi oleh tim admin sebelum dapat membuat link promosi referral atau mengajukan penarikan komisi.
              </p>
              <div className="p-3.5 rounded-2xl bg-cream dark:bg-charcoal text-xs text-dustyRose font-semibold">
                Status saat ini: Menunggu Verifikasi (~1x24 jam kerja)
              </div>
              <div className="pt-2 flex justify-center gap-3">
                <Link
                  href="/dashboard/affiliate"
                  className="px-6 py-2.5 rounded-xl bg-dustyRose text-white text-xs font-semibold hover:bg-softPink hover:text-charcoal transition-colors"
                >
                  Kembali ke Overview
                </Link>
                <Link
                  href="/contact"
                  className="px-6 py-2.5 rounded-xl border border-softPink/40 text-xs font-semibold hover:bg-softPink/10 transition-colors"
                >
                  Hubungi Admin CS
                </Link>
              </div>
            </div>
          ) : (
            children
          )}
        </main>
      </div>

    </div>
  );
}
