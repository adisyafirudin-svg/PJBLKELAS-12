"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { recordAffiliateClick } from "@/lib/dataStore";

interface ReferralAttribution {
  affiliateCode: string;
  timestamp: number;
  productId?: string;
  channel: 'Instagram' | 'Shopee Live' | 'TikTok Live' | 'Facebook' | 'Direct';
}

interface AffiliateTrackingContextType {
  activeAttribution: ReferralAttribution | null;
  trackClick: (affiliateCode: string, productId?: string, channel?: string) => Promise<void>;
  createAffiliateUrl: (productId: string, affiliateCode: string) => string;
}

const TrackingContext = createContext<AffiliateTrackingContextType | undefined>(undefined);

const ATTRIBUTION_KEY = "ootdgrils_referral_attribution";
const ATTRIBUTION_WINDOW_DAYS = 30; // 30-day cookie window

export function AffiliateTrackingProvider({ children }: { children: React.ReactNode }) {
  const [activeAttribution, setActiveAttribution] = useState<ReferralAttribution | null>(null);

  // Check URL params for ref code on any page visit
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Load existing attribution and verify 30-day expiry
    try {
      const stored = localStorage.getItem(ATTRIBUTION_KEY);
      if (stored) {
        const parsed: ReferralAttribution = JSON.parse(stored);
        const ageInDays = (Date.now() - parsed.timestamp) / (1000 * 60 * 60 * 24);
        if (ageInDays <= ATTRIBUTION_WINDOW_DAYS) {
          setActiveAttribution(parsed);
        } else {
          localStorage.removeItem(ATTRIBUTION_KEY);
        }
      }
    } catch (e) {
      console.error("Attribution load error", e);
    }

    // Inspect URL for ?ref=... or ?source=...
    const urlParams = new URLSearchParams(window.location.search);
    const ref = urlParams.get("ref");
    const source = (urlParams.get("source") || "Direct") as ReferralAttribution['channel'];
    const prodId = urlParams.get("prod") || undefined;

    if (ref) {
      // Last-Click Attribution: overwrites previous attribution
      const newAttribution: ReferralAttribution = {
        affiliateCode: ref,
        timestamp: Date.now(),
        productId: prodId,
        channel: ['Instagram', 'Shopee Live', 'TikTok Live', 'Facebook', 'Direct'].includes(source) 
          ? source 
          : 'Direct',
      };

      localStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(newAttribution));
      setActiveAttribution(newAttribution);

      // Record click asynchronously
      recordAffiliateClick({
        affiliateCode: ref,
        productId: prodId,
        sourceChannel: newAttribution.channel,
      }).catch(console.error);
    }
  }, []);

  const trackClick = async (affiliateCode: string, productId?: string, channel: string = 'Direct') => {
    const validChannel = (['Instagram', 'Shopee Live', 'TikTok Live', 'Facebook', 'Direct'].includes(channel)
      ? channel
      : 'Direct') as ReferralAttribution['channel'];

    const newAttribution: ReferralAttribution = {
      affiliateCode,
      timestamp: Date.now(),
      productId,
      channel: validChannel,
    };

    if (typeof window !== "undefined") {
      localStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(newAttribution));
    }
    setActiveAttribution(newAttribution);

    await recordAffiliateClick({
      affiliateCode,
      productId,
      sourceChannel: validChannel,
    });
  };

  const createAffiliateUrl = (productId: string, affiliateCode: string) => {
    const origin = typeof window !== "undefined" ? window.location.origin : "https://ootdgrils.id";
    return `${origin}/products/${productId}?ref=${encodeURIComponent(affiliateCode)}&source=TikTok+Live`;
  };

  return (
    <TrackingContext.Provider
      value={{
        activeAttribution,
        trackClick,
        createAffiliateUrl,
      }}
    >
      {children}
    </TrackingContext.Provider>
  );
}

export function useAffiliateTracking() {
  const context = useContext(TrackingContext);
  if (!context) {
    throw new Error("useAffiliateTracking must be used within an AffiliateTrackingProvider");
  }
  return context;
}
