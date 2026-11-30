"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { 
  Heart, 
  Search, 
  Menu, 
  X, 
  Sparkles, 
  Sun, 
  Moon, 
  User, 
  LayoutDashboard, 
  LogOut,
  TrendingUp,
  Tag,
  ChevronDown
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import { useTheme } from "@/context/ThemeContext";
import { NotificationDropdown } from "@/components/common/NotificationDropdown";

export function Navbar() {
  const pathname = usePathname();
  const { user, role, logout } = useAuth();
  const { wishlistCount } = useWishlist();
  const { theme, toggleTheme } = useTheme();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  // Check if current route is dashboard (dashboards have their own specialized header/sidebar)
  const isDashboard = pathname?.startsWith("/dashboard");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Katalog", href: "/catalog" },
    { label: "Trending", href: "/catalog?sort=trending" },
    { label: "Tentang Kami", href: "/about" },
    { label: "Kontak", href: "/contact" },
  ];

  if (isDashboard) {
    // Return lightweight mini-bar or let dashboard manage its top bar
    return null;
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 dark:bg-[#181418]/90 backdrop-blur-md shadow-sm border-b border-softPink/30 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand Identity */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-full overflow-hidden shadow-md shadow-softPink/40 group-hover:scale-105 transition-transform bg-white border border-softPink/40 shrink-0">
              <Image
                src="/images/logo.png"
                alt="OOTDGrils Logo"
                width={40}
                height={40}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif-luxury text-2xl tracking-wider font-semibold text-charcoal dark:text-white leading-none">
                OOTD<span className="text-dustyRose">Grils</span>
              </span>
              <span className="text-[10px] tracking-widest uppercase text-charcoal/60 dark:text-cream/60 font-medium">
                Affiliate Center
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-sm tracking-wide font-medium transition-colors relative py-1 ${
                    isActive
                      ? "text-dustyRose font-semibold"
                      : "text-charcoal/80 dark:text-cream/80 hover:text-dustyRose dark:hover:text-softPink"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-dustyRose rounded-full animate-fade-in" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions: Wishlist, Notification, Theme, Auth */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Search link */}
            <Link
              href="/catalog"
              aria-label="Pencarian"
              className="p-2 text-charcoal/70 dark:text-cream/70 hover:text-dustyRose hover:bg-softPink/20 rounded-full transition-colors"
            >
              <Search className="w-5 h-5" />
            </Link>

            {/* Wishlist Link with Badge */}
            <Link
              href="/catalog?wishlist=true"
              aria-label="Wishlist"
              className="p-2 relative text-charcoal/70 dark:text-cream/70 hover:text-dustyRose hover:bg-softPink/20 rounded-full transition-colors"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-dustyRose text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Notification Dropdown (if user is logged in) */}
            {user && <NotificationDropdown />}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Ubah Tema"
              className="p-2 text-charcoal/70 dark:text-cream/70 hover:text-dustyRose hover:bg-softPink/20 rounded-full transition-colors"
            >
              {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>

            {/* Auth Dropdown or Login Button */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 pl-2.5 rounded-full border border-softPink/40 bg-white/60 dark:bg-charcoal/60 hover:bg-white dark:hover:bg-charcoal transition-all shadow-sm"
                >
                  <span className="text-xs font-medium max-w-[100px] truncate hidden sm:inline-block">
                    {user.full_name.split(" ")[0]}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-softPink flex items-center justify-center text-xs font-bold text-white overflow-hidden ring-1 ring-dustyRose/40">
                    {user.avatar_url ? (
                      <img src={user.avatar_url} alt={user.full_name} className="w-full h-full object-cover" />
                    ) : (
                      user.full_name.charAt(0)
                    )}
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-charcoal/50 dark:text-cream/50" />
                </button>

                {/* Dropdown Menu */}
                {userDropdownOpen && (
                  <div 
                    className="absolute right-0 mt-2 w-56 bg-white dark:bg-[#221B22] rounded-2xl shadow-xl border border-softPink/20 py-2 animate-fade-in z-50"
                    onMouseLeave={() => setUserDropdownOpen(false)}
                  >
                    <div className="px-4 py-2 border-b border-softPink/10">
                      <p className="text-sm font-semibold text-charcoal dark:text-white truncate">{user.full_name}</p>
                      <span className={`inline-block text-[10px] px-2 py-0.5 rounded-full font-medium mt-1 ${
                        user.role === 'admin' 
                          ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300' 
                          : 'bg-dustyRose/20 text-dustyRose dark:text-softPink'
                      }`}>
                        {user.role === 'admin' ? '🛡️ Admin Master' : '💎 Affiliate Member'}
                      </span>
                    </div>

                    <Link
                      href={user.role === 'admin' ? '/dashboard/admin' : '/dashboard/affiliate'}
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-charcoal/80 dark:text-cream/80 hover:bg-softPink/15 hover:text-dustyRose transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4 text-dustyRose" />
                      Dashboard {user.role === 'admin' ? 'Admin' : 'Affiliate'}
                    </Link>

                    {user.role === 'affiliate' && (
                      <Link
                        href="/dashboard/affiliate/links"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-charcoal/80 dark:text-cream/80 hover:bg-softPink/15 hover:text-dustyRose transition-colors"
                      >
                        <Tag className="w-4 h-4 text-dustyRose" />
                        Buat Link Referral
                      </Link>
                    )}

                    <div className="border-t border-softPink/10 my-1" />

                    <button
                      onClick={() => {
                        logout();
                        setUserDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Keluar (Logout)
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/auth/login"
                  className="text-xs sm:text-sm font-medium px-3.5 py-1.5 text-charcoal dark:text-cream hover:text-dustyRose transition-colors"
                >
                  Masuk
                </Link>
                <Link
                  href="/auth/register"
                  className="text-xs sm:text-sm font-medium px-4 py-1.5 rounded-full bg-charcoal dark:bg-white text-white dark:text-charcoal hover:bg-dustyRose dark:hover:bg-softPink dark:hover:text-charcoal transition-all shadow-sm"
                >
                  Gabung Affiliate
                </Link>
              </div>
            )}

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-charcoal dark:text-cream hover:text-dustyRose"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-charcoal dark:text-cream" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-down Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 dark:bg-[#1D171D]/95 backdrop-blur-xl border-b border-softPink/30 px-6 py-6 shadow-xl animate-fade-in">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-medium py-1.5 ${
                  pathname === link.href ? "text-dustyRose font-semibold" : "text-charcoal dark:text-cream"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t border-softPink/20 pt-4 flex flex-col gap-3">
              {user ? (
                <>
                  <Link
                    href={user.role === 'admin' ? '/dashboard/admin' : '/dashboard/affiliate'}
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-2.5 text-center text-sm font-semibold rounded-xl bg-dustyRose text-white"
                  >
                    Buka Dashboard ({user.role === 'admin' ? 'Admin' : 'Affiliate'})
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full py-2 text-center text-sm font-medium text-red-500"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex gap-3">
                  <Link
                    href="/auth/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex-1 py-2 text-center text-sm font-medium rounded-xl border border-dustyRose text-dustyRose"
                  >
                    Masuk
                  </Link>
                  <Link
                    href="/auth/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex-1 py-2 text-center text-sm font-semibold rounded-xl bg-dustyRose text-white"
                  >
                    Daftar Affiliate
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
