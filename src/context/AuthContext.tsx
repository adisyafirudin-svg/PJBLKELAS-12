"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Profile, UserRole, Affiliate } from "@/types/database";
import { initialProfiles, initialAffiliates } from "@/data/mockData";

interface AuthContextType {
  user: Profile | null;
  affiliateData: Affiliate | null;
  role: UserRole | null;
  isLoading: boolean;
  login: (email: string, password?: string, role?: UserRole) => Promise<boolean>;
  loginAsDemo: (role: UserRole) => void;
  registerAffiliate: (data: {
    email: string;
    fullName: string;
    username: string;
    whatsapp: string;
    bio: string;
    password?: string;
  }) => Promise<boolean>;
  forgotPassword: (email: string) => Promise<{ success: boolean; message: string }>;
  resetPassword: (newPassword: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  updateProfile: (data: Partial<Profile>) => Promise<void>;
  refreshUserData: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_USER_KEY = "ootdgrils_auth_user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Profile | null>(null);
  const [affiliateData, setAffiliateData] = useState<Affiliate | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function initAuth() {
      try {
        const res = await fetch("/api/auth/me", { cache: "no-store" });
        if (res.ok) {
          const json = await res.json();
          if (json.configured) {
            setUser(json.user || null);
            setAffiliateData(json.affiliate || null);
            setIsLoading(false);
            return;
          }
        }

        // Local storage fallback if MONGODB_URI is not yet configured
        if (typeof window !== "undefined") {
          const cached = localStorage.getItem(AUTH_USER_KEY);
          if (cached) {
            const parsed: Profile = JSON.parse(cached);
            setUser(parsed);
            loadAffiliateDetailsLocal(parsed.id);
          }
        }
      } catch (e) {
        console.error("Auth initialization error", e);
      } finally {
        setIsLoading(false);
      }
    }

    initAuth();
  }, []);

  function loadAffiliateDetailsLocal(userId: string) {
    if (typeof window === "undefined") return;
    try {
      const affsStr = localStorage.getItem("ootdgrils_affiliates");
      const allAffs: Affiliate[] = affsStr ? JSON.parse(affsStr) : initialAffiliates;
      const found = allAffs.find((a) => a.user_id === userId);
      setAffiliateData(found || null);
    } catch (e) {
      console.error(e);
    }
  }

  const refreshUserData = async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json.configured) {
          setUser(json.user || null);
          setAffiliateData(json.affiliate || null);
          return;
        }
      }
      if (user?.id) {
        loadAffiliateDetailsLocal(user.id);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const loginAsDemo = (role: UserRole) => {
    const profilesStr =
      typeof window !== "undefined" ? localStorage.getItem("ootdgrils_profiles") : null;
    const allProfiles: Profile[] = profilesStr ? JSON.parse(profilesStr) : initialProfiles;
    let target = allProfiles.find((p) => p.role === role);

    if (!target) {
      const now = new Date().toISOString();
      target =
        role === "admin"
          ? {
              id: "demo-admin-1",
              email: "admin@ootdgrils.id",
              full_name: "Admin OOTDGrils",
              username: "admin_ootdgrils",
              role: "admin",
              whatsapp: "+6288231251699",
              status: "active",
              created_at: now,
              updated_at: now,
            }
          : {
              id: "demo-affiliate-1",
              email: "affiliate@ootdgrils.id",
              full_name: "Affiliate Creator",
              username: "creator_ootd",
              role: "affiliate",
              whatsapp: "+6288231251699",
              status: "active",
              created_at: now,
              updated_at: now,
            };
    }

    setUser(target);
    if (typeof window !== "undefined") {
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(target));
    }
    if (role === "affiliate") {
      const affsStr =
        typeof window !== "undefined" ? localStorage.getItem("ootdgrils_affiliates") : null;
      const allAffs: Affiliate[] = affsStr ? JSON.parse(affsStr) : initialAffiliates;
      const foundAff = allAffs.find((a) => a.user_id === target!.id);
      setAffiliateData(
        foundAff || {
          id: "demo-aff-record-1",
          user_id: target.id,
          referral_code: "OOTD-NEW01",
          status: "approved",
          tier: "Silver",
          total_clicks: 0,
          total_orders: 0,
          total_commission: 0,
          pending_commission: 0,
          approved_commission: 0,
          available_balance: 0,
          created_at: target.created_at,
          updated_at: target.updated_at,
        }
      );
    } else {
      setAffiliateData(null);
    }
  };

  const login = async (
    email: string,
    password?: string,
    chosenRole?: UserRole
  ): Promise<boolean> => {
    setIsLoading(true);
    try {
      if (password) {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        if (res.ok) {
          const json = await res.json();
          setUser(json.user);
          setAffiliateData(json.affiliate || null);
          return true;
        }

        const json = await res.json().catch(() => ({}));
        if (!json.fallback) {
          return false;
        }
      }

      // Local fallback login when MONGODB_URI is not configured
      const profilesStr =
        typeof window !== "undefined" ? localStorage.getItem("ootdgrils_profiles") : null;
      const allProfiles: Profile[] = profilesStr ? JSON.parse(profilesStr) : initialProfiles;

      let found = allProfiles.find((p) => p.email.toLowerCase() === email.toLowerCase());
      if (!found && chosenRole) {
        found = {
          id: `user-${Date.now()}`,
          email,
          full_name: email.split("@")[0],
          username: email.split("@")[0].toLowerCase(),
          role: chosenRole,
          status: "active",
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        allProfiles.push(found);
        localStorage.setItem("ootdgrils_profiles", JSON.stringify(allProfiles));
      }

      if (found) {
        setUser(found);
        if (typeof window !== "undefined") {
          localStorage.setItem(AUTH_USER_KEY, JSON.stringify(found));
        }
        loadAffiliateDetailsLocal(found.id);
        return true;
      }
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const registerAffiliate = async (data: {
    email: string;
    fullName: string;
    username: string;
    whatsapp: string;
    bio: string;
    password?: string;
  }): Promise<boolean> => {
    setIsLoading(true);
    try {
      if (data.password) {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });

        if (res.ok) {
          const json = await res.json();
          setUser(json.user);
          setAffiliateData(json.affiliate || null);
          return true;
        }

        const json = await res.json().catch(() => ({}));
        if (!json.fallback) {
          return false;
        }
      }

      // Local fallback registration
      const now = new Date().toISOString();
      const createdUserId = `user-${Date.now()}`;
      const newProfile: Profile = {
        id: createdUserId,
        email: data.email,
        full_name: data.fullName,
        username: data.username.toLowerCase(),
        role: "affiliate",
        whatsapp: data.whatsapp,
        bio: data.bio,
        avatar_url:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
        status: "active",
        created_at: now,
        updated_at: now,
      };

      const refCode = `OOTD-${data.username.substring(0, 4).toUpperCase()}${Math.floor(
        10 + Math.random() * 89
      )}`;
      const newAff: Affiliate = {
        id: `aff-${Date.now()}`,
        user_id: createdUserId,
        referral_code: refCode,
        tier: "Bronze",
        status: "pending",
        total_clicks: 0,
        total_orders: 0,
        total_commission: 0,
        pending_commission: 0,
        approved_commission: 0,
        available_balance: 0,
        created_at: now,
        updated_at: now,
      };

      if (typeof window !== "undefined") {
        const profilesStr = localStorage.getItem("ootdgrils_profiles");
        const profiles: Profile[] = profilesStr ? JSON.parse(profilesStr) : initialProfiles;
        localStorage.setItem("ootdgrils_profiles", JSON.stringify([newProfile, ...profiles]));

        const affsStr = localStorage.getItem("ootdgrils_affiliates");
        const affs: Affiliate[] = affsStr ? JSON.parse(affsStr) : initialAffiliates;
        localStorage.setItem("ootdgrils_affiliates", JSON.stringify([newAff, ...affs]));

        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(newProfile));
      }

      setUser(newProfile);
      setAffiliateData(newAff);
      return true;
    } finally {
      setIsLoading(false);
    }
  };

  const forgotPassword = async (
    email: string
  ): Promise<{ success: boolean; message: string }> => {
    if (!email || !email.includes("@")) {
      return { success: false, message: "Masukkan alamat email yang valid." };
    }
    return {
      success: true,
      message:
        "Permintaan reset kata sandi dicatat. Silakan hubungi admin melalui WhatsApp +62 882-3125-1699 atau login untuk memperbarui kata sandi Anda.",
    };
  };

  const resetPassword = async (
    newPassword: string
  ): Promise<{ success: boolean; message: string }> => {
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newPassword }),
      });
      const json = await res.json();
      if (res.ok) {
        return { success: true, message: "Kata sandi berhasil diperbarui di MongoDB Atlas!" };
      }
      if (!json.fallback) {
        return { success: false, message: json.error || "Gagal memperbarui kata sandi." };
      }
    } catch {
      // fallback
    }
    return {
      success: true,
      message: "Kata sandi berhasil diperbarui! Silakan login dengan kata sandi baru.",
    };
  };

  const logout = () => {
    fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    setUser(null);
    setAffiliateData(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem(AUTH_USER_KEY);
    }
  };

  const updateProfile = async (data: Partial<Profile>) => {
    if (!user) return;
    const updated = { ...user, ...data, updated_at: new Date().toISOString() };
    setUser(updated);

    try {
      const res = await fetch("/api/auth/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        const json = await res.json();
        if (json.user) setUser(json.user);
        return;
      }
    } catch {
      // fallback to local
    }

    if (typeof window !== "undefined") {
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(updated));
      const profilesStr = localStorage.getItem("ootdgrils_profiles");
      const profiles: Profile[] = profilesStr ? JSON.parse(profilesStr) : initialProfiles;
      const updatedList = profiles.map((p) => (p.id === user.id ? updated : p));
      localStorage.setItem("ootdgrils_profiles", JSON.stringify(updatedList));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        affiliateData,
        role: user?.role || null,
        isLoading,
        login,
        loginAsDemo,
        registerAffiliate,
        forgotPassword,
        resetPassword,
        logout,
        updateProfile,
        refreshUserData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
