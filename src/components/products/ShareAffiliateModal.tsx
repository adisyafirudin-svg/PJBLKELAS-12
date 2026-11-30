"use client";

import React, { useState } from "react";
import { Product } from "@/types/database";
import { useAuth } from "@/context/AuthContext";
import { useAffiliateTracking } from "@/context/AffiliateTrackingContext";
import { formatRupiah, calculateCommission } from "@/lib/utils";
import { 
  X, 
  Copy, 
  Check, 
  Share2, 
  Sparkles, 
  QrCode, 
  ExternalLink,
  MessageCircle
} from "lucide-react";
import Link from "next/link";

interface ShareAffiliateModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export function ShareAffiliateModal({ product, isOpen, onClose }: ShareAffiliateModalProps) {
  const { user, affiliateData } = useAuth();
  const { createAffiliateUrl } = useAffiliateTracking();

  const [copied, setCopied] = useState(false);
  const [selectedChannel, setSelectedChannel] = useState<string>("TikTok Live");

  if (!isOpen) return null;

  // Use logged-in affiliate's unique code, or fallback to demo code
  const referralCode = affiliateData?.referral_code || (user?.role === 'affiliate' ? `OOTD-${user.username.toUpperCase()}` : "OOTD-VIP99");
  
  const displayPrice = product.discount_price || product.price;
  const commAmount = calculateCommission(displayPrice, product.commission_rate);

  // Generate affiliate tracking link
  const origin = typeof window !== "undefined" ? window.location.origin : "https://ootdgrils.id";
  const trackingUrl = `${origin}/products/${product.slug}?ref=${encodeURIComponent(referralCode)}&source=${encodeURIComponent(selectedChannel)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(trackingUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const shareViaWhatsApp = () => {
    const text = `Hai sis! Cek ${product.name} ini deh, lagi diskon jadi ${formatRupiah(displayPrice)} di OOTDGrils: ${trackingUrl}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-[#201A20] w-full max-w-lg rounded-3xl p-6 shadow-2xl border border-softPink/30 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-charcoal/50 dark:text-cream/50 hover:bg-softPink/20 hover:text-dustyRose transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-full bg-softPink/20 flex items-center justify-center text-dustyRose">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-serif-luxury text-xl font-bold text-charcoal dark:text-white">
              Bagikan & Raih Komisi
            </h3>
            <p className="text-xs text-charcoal/60 dark:text-cream/60">
              Sistem atribusi 30 hari (Last-Click Cookie)
            </p>
          </div>
        </div>

        {/* Product preview card */}
        <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-cream dark:bg-[#181418] border border-softPink/20 mb-5">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-14 h-14 rounded-xl object-cover"
          />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-charcoal dark:text-white truncate">
              {product.name}
            </p>
            <p className="text-xs text-dustyRose font-bold">
              {formatRupiah(displayPrice)}
            </p>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-charcoal/50 dark:text-cream/50 block">Komisi Kamu</span>
            <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
              +{formatRupiah(commAmount)}
            </span>
          </div>
        </div>

        {/* Channel Selection */}
        <div className="mb-4">
          <label className="text-xs font-semibold text-charcoal dark:text-white block mb-2">
            Pilih Target Channel Promosi:
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {["TikTok Live", "Shopee Live", "Instagram", "Facebook"].map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => setSelectedChannel(ch)}
                className={`py-2 px-2.5 text-xs font-medium rounded-xl border text-center transition-all ${
                  selectedChannel === ch
                    ? "border-dustyRose bg-dustyRose text-white shadow-sm"
                    : "border-softPink/30 bg-white dark:bg-charcoal text-charcoal dark:text-cream hover:border-dustyRose"
                }`}
              >
                {ch}
              </button>
            ))}
          </div>
        </div>

        {/* Generated Affiliate Tracking Link */}
        <div className="mb-5">
          <label className="text-xs font-semibold text-charcoal dark:text-white block mb-1.5">
            Link Referral Unik Kamu ({referralCode}):
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={trackingUrl}
              className="flex-1 px-3.5 py-2.5 text-xs bg-cream dark:bg-charcoal border border-softPink/30 rounded-xl text-charcoal dark:text-cream focus:outline-none select-all"
            />
            <button
              onClick={handleCopy}
              className={`px-4 py-2.5 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-all shadow-sm ${
                copied
                  ? "bg-emerald-600 text-white"
                  : "bg-dustyRose hover:bg-softPink text-white hover:text-charcoal"
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" /> Tersalin!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" /> Salin Link
                </>
              )}
            </button>
          </div>
        </div>

        {/* Direct Sharing buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={shareViaWhatsApp}
            className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4" /> Share WhatsApp
          </button>
          <Link
            href={trackingUrl}
            target="_blank"
            className="py-2.5 px-4 rounded-xl border border-softPink/40 hover:bg-softPink/15 text-xs font-semibold text-charcoal dark:text-cream flex items-center justify-center gap-1.5 transition-colors"
          >
            <ExternalLink className="w-4 h-4" /> Uji Coba Buka Link
          </Link>
        </div>

        {/* Tip */}
        <div className="mt-4 pt-4 border-t border-softPink/15 text-[11px] text-charcoal/60 dark:text-cream/60 flex items-center justify-between">
          <span>Setiap klik tercatat otomatis di dashboard analitikmu.</span>
          <span className="text-dustyRose font-semibold">Cookie: 30 Hari</span>
        </div>

      </div>
    </div>
  );
}
