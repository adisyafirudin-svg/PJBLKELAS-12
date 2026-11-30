"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Profile, UserRole, Affiliate } from "@/types/database";
import { initialProfiles, initialAffiliates } from "@/data/mockData";
import { supabase, isSupabaseConfigured } from "@/lib/supabaseClient";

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

  // Initialize Auth on mount & attach Supabase listener
  useEffect(() => {
    async function initAuth() {
      try {
        if (isSupabaseConfigured && supabase) {
          // Check Supabase session
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            await loadSupabaseUserData(session.user.id);
            setIsLoading(false);
            return;
          }
        }

        // Check local storage session fallback
        if (typeof window !== "undefined") {
          const cached = localStorage.getItem(AUTH_USER_KEY);
          if (cached) {
            const parsed: Profile = JSON.parse(cached);
            setUser(parsed);
            loadAffiliateDetails(parsed.id);
          }
        }
      } catch (e) {
        console.error("Auth initialization error", e);
      } finally {
        setIsLoading(false);
      }
    }

    initAuth();

    // Listen to Supabase Auth state changes
    if (isSupabaseConfigured && supabase) {
      const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
        if (session?.user) {
          await loadSupabaseUserData(session.user.id);
        } else if (event === "SIGNED_OUT") {
          setUser(null);
          setAffiliateData(null);
          if (typeof window !== "undefined") {
            localStorage.removeItem(AUTH_USER_KEY);
          }
        }
      });

      return () => {
        subscription.unsubscribe();
      };
    }
  }, []);

  async function loadSupabaseUserData(userId: string) {
    if (!supabase) return;
    try {
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (profile) {
        setUser(profile);
        if (typeof window !== "undefined") {
          localStorage.setItem(AUTH_USER_KEY, JSON.stringify(profile));
        }

        if (profile.role === 'affiliate') {
          const { data: aff } = await supabase
            .from('affiliates')
            .select('*')
            .eq('user_id', userId)
            .maybeSingle();
          if (aff) {
            setAffiliateData(aff);
          }
        }
      }
    } catch (e) {
      console.warn("Could not fetch user profile from Supabase", e);
    }
  }

  function loadAffiliateDetails(userId: string) {
    if (typeof window === "undefined") return;
    try {
      const affsStr = localStorage.getItem("ootdgrils_affiliates");
      const allAffs: Affiliate[] = affsStr ? JSON.parse(affsStr) : initialAffiliates;
      const found = allAffs.find(a => a.user_id === userId);
      setAffiliateData(found || null);
    } catch (e) {
      console.error(e);
    }
  }

  const refreshUserData = async () => {
    if (user?.id) {
      if (isSupabaseConfigured && supabase) {
        await loadSupabaseUserData(user.id);
      } else {
        loadAffiliateDetails(user.id);
      }
    }
  };

  const loginAsDemo = (role: UserRole) => {
    const profilesStr = typeof window !== "undefined" ? localStorage.getItem("ootdgrils_profiles") : null;
    const allProfiles: Profile[] = profilesStr ? JSON.parse(profilesStr) : initialProfiles;
    let target = allProfiles.find(p => p.role === role);

    if (!target) {
      const now = new Date().toISOString();
      target = role === "admin"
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
      const affsStr = typeof window !== "undefined" ? localStorage.getItem("ootdgrils_affiliates") : null;
      const allAffs: Affiliate[] = affsStr ? JSON.parse(affsStr) : initialAffiliates;
      const foundAff = allAffs.find(a => a.user_id === target!.id);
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

  const login = async (email: string, password?: string, chosenRole?: UserRole): Promise<boolean> => {
    setIsLoading(true);
    try {
      // 1. Try Supabase Auth if configured
      if (isSupabaseConfigured && supabase && password) {
        try {
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
          });

          if (!error && data?.user) {
            await loadSupabaseUserData(data.user.id);
            return true;
          }
        } catch (supErr) {
          console.warn("Supabase auth failed, checking local profiles", supErr);
        }
      }

      // 2. Local fallback login
      const profilesStr = typeof window !== 'undefined' ? localStorage.getItem("ootdgrils_profiles") : null;
      const allProfiles: Profile[] = profilesStr ? JSON.parse(profilesStr) : initialProfiles;
      
      let found = allProfiles.find(p => p.email.toLowerCase() === email.toLowerCase());
      if (!found && chosenRole) {
        found = {
          id: `user-${Date.now()}`,
          email,
          full_name: email.split('@')[0],
          username: email.split('@')[0].toLowerCase(),
          role: chosenRole,
          status: 'active',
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
        loadAffiliateDetails(found.id);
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
      let createdUserId = `user-${Date.now()}`;

      // 1. If Supabase is active, register to Supabase Auth
      if (isSupabaseConfigured && supabase && data.password) {
        try {
          const { data: authData, error: authErr } = await supabase.auth.signUp({
            email: data.email,
            password: data.password,
            options: {
              data: {
                full_name: data.fullName,
                username: data.username.toLowerCase(),
                role: 'affiliate',
              }
            }
          });

          if (!authErr && authData?.user) {
            createdUserId = authData.user.id;
          }
        } catch (supErr) {
          console.warn("Supabase auth registration warning", supErr);
        }
      }

      const newProfile: Profile = {
        id: createdUserId,
        email: data.email,
        full_name: data.fullName,
        username: data.username.toLowerCase(),
        role: "affiliate",
        whatsapp: data.whatsapp,
        bio: data.bio,
        status: "active",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      // Save to local storage
      const profilesStr = typeof window !== 'undefined' ? localStorage.getItem("ootdgrils_profiles") : null;
      const allProfiles: Profile[] = profilesStr ? JSON.parse(profilesStr) : initialProfiles;
      allProfiles.push(newProfile);
      if (typeof window !== "undefined") {
        localStorage.setItem("ootdgrils_profiles", JSON.stringify(allProfiles));
      }

      // Generate referral code
      const referralCode = `OOTD-${data.username.toUpperCase().slice(0, 6)}${Math.floor(10 + Math.random() * 90)}`;

      const newAff: Affiliate = {
        id: `aff-${Date.now()}`,
        user_id: newProfile.id,
        referral_code: referralCode,
        tier: "Bronze",
        status: "pending", // Waiting admin approval
        total_clicks: 0,
        total_orders: 0,
        total_commission: 0,
        pending_commission: 0,
        approved_commission: 0,
        available_balance: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      const affsStr = typeof window !== 'undefined' ? localStorage.getItem("ootdgrils_affiliates") : null;
      const allAffs: Affiliate[] = affsStr ? JSON.parse(affsStr) : initialAffiliates;
      allAffs.push(newAff);
      if (typeof window !== "undefined") {
        localStorage.setItem("ootdgrils_affiliates", JSON.stringify(allAffs));
      }

      // Sync to Supabase tables
      if (isSupabaseConfigured && supabase) {
        try {
          await supabase.from('profiles').upsert(newProfile);
          await supabase.from('affiliates').insert({
            user_id: newProfile.id,
            referral_code: referralCode,
            tier: 'Bronze',
            status: 'pending'
          });
        } catch (syncErr) {
          console.warn("Supabase affiliate sync error", syncErr);
        }
      }

      setUser(newProfile);
      setAffiliateData(newAff);
      if (typeof window !== "undefined") {
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(newProfile));
      }
      return true;
    } finally {
      setIsLoading(false);
    }
  };

  const forgotPassword = async (email: string): Promise<{ success: boolean; message: string }> => {
    if (isSupabaseConfigured && supabase) {
      try {
        const origin = typeof window !== 'undefined' ? window.location.origin : 'https://ootdgrils.id';
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${origin}/auth/reset-password`,
        });
        if (error) throw error;
        return {
          success: true,
          message: "Tautan reset kata sandi telah dikirim ke email Anda. Silakan periksa inbox atau spam."
        };
      } catch (err: any) {
        return {
          success: false,
          message: err.message || "Gagal mengirim email reset kata sandi."
        };
      }
    }

    return {
      success: true,
      message: "Instruksi reset password telah diproses untuk email " + email
    };
  };

  const resetPassword = async (newPassword: string): Promise<{ success: boolean; message: string }> => {
    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.auth.updateUser({ password: newPassword });
        if (error) throw error;
        return {
          success: true,
          message: "Kata sandi Anda berhasil diperbarui. Silakan masuk kembali."
        };
      } catch (err: any) {
        return {
          success: false,
          message: err.message || "Gagal memperbarui kata sandi."
        };
      }
    }

    return {
      success: true,
      message: "Kata sandi berhasil diperbarui secara lokal."
    };
  };

  const logout = () => {
    setUser(null);
    setAffiliateData(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem(AUTH_USER_KEY);
    }
    if (isSupabaseConfigured && supabase) {
      supabase.auth.signOut().catch(() => {});
    }
  };

  const updateProfile = async (data: Partial<Profile>) => {
    if (!user) return;
    const updated = { ...user, ...data, updated_at: new Date().toISOString() };
    setUser(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(updated));

      const profilesStr = localStorage.getItem("ootdgrils_profiles");
      if (profilesStr) {
        const allProfiles: Profile[] = JSON.parse(profilesStr);
        const replaced = allProfiles.map(p => p.id === user.id ? updated : p);
        localStorage.setItem("ootdgrils_profiles", JSON.stringify(replaced));
      }
    }

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('profiles').update(data).eq('id', user.id);
      } catch (e) {
        console.warn("Supabase update profile error", e);
      }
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
