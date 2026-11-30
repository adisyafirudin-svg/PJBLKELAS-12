"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Heart, 
  Star, 
  Share2, 
  ShoppingBag, 
  ArrowLeft, 
  ShieldCheck, 
  Truck, 
  Sparkles,
  ExternalLink,
  MessageSquare,
  Check
} from "lucide-react";
import { Product, Review } from "@/types/database";
import { fetchProductBySlug, fetchProducts, fetchReviews, addReview } from "@/lib/dataStore";
import { formatRupiah, calculateCommission, formatDate } from "@/lib/utils";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import { useAffiliateTracking } from "@/context/AffiliateTrackingContext";
import { ShareAffiliateModal } from "@/components/products/ShareAffiliateModal";
import { ProductCard } from "@/components/products/ProductCard";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const router = useRouter();

  const { isInWishlist, toggleWishlist } = useWishlist();
  const { user } = useAuth();
  const { activeAttribution } = useAffiliateTracking();

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  // User selections
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  // Review Form
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewName, setReviewName] = useState<string>(user?.full_name || "");
  const [reviewComment, setReviewComment] = useState<string>("");
  const [isSubmittingReview, setIsSubmittingReview] = useState<boolean>(false);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);

    fetchProductBySlug(slug).then(async (prod) => {
      if (prod) {
        setProduct(prod);
        setSelectedImage(prod.images[0]);
        if (prod.sizes.length > 0) setSelectedSize(prod.sizes[0]);
        if (prod.colors.length > 0) setSelectedColor(prod.colors[0]);

        // Load reviews
        const revs = await fetchReviews(prod.id);
        setReviews(revs);

        // Load related
        const all = await fetchProducts();
        setRelatedProducts(all.filter((p) => p.id !== prod.id).slice(0, 4));
      }
      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return (
      <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 text-center">
        <div className="w-12 h-12 rounded-full border-4 border-dustyRose border-t-transparent animate-spin mx-auto mb-4" />
        <p className="text-sm text-charcoal/60 dark:text-cream/60">Memuat detail fashion...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-32 pb-20 max-w-md mx-auto px-4 text-center">
        <h2 className="font-serif-luxury text-2xl font-bold mb-3">Produk Tidak Ditemukan</h2>
        <p className="text-sm text-charcoal/60 mb-6">Busana yang Anda cari mungkin sudah habis atau dipindahkan.</p>
        <Link href="/catalog" className="px-6 py-2.5 bg-dustyRose text-white rounded-full text-xs font-semibold">
          Kembali ke Katalog
        </Link>
      </div>
    );
  }

  const isFavorited = isInWishlist(product.id);
  const displayPrice = product.discount_price || product.price;
  const commAmount = calculateCommission(displayPrice, product.commission_rate);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;

    setIsSubmittingReview(true);
    try {
      const created = await addReview({
        product_id: product.id,
        user_name: reviewName || "Fashion Lover",
        rating: reviewRating,
        comment: reviewComment,
      });
      setReviews([created, ...reviews]);
      setReviewComment("");
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const handleBuyNow = () => {
    // Direct affiliate redirect to TikTok Shop / Shopee
    // If active attribution exists, include referral tag
    let finalUrl = product.marketplace_url;
    if (activeAttribution) {
      const sep = finalUrl.includes("?") ? "&" : "?";
      finalUrl = `${finalUrl}${sep}ref=${activeAttribution.affiliateCode}`;
    }
    window.open(finalUrl, "_blank");
  };

  return (
    <div className="pt-28 pb-20 bg-cream dark:bg-[#181418] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb & Back */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/catalog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal/60 dark:text-cream/60 hover:text-dustyRose transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Katalog</span>
          </Link>

          {activeAttribution && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-softPink/20 text-dustyRose text-[11px] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Direferensikan oleh: {activeAttribution.affiliateCode}</span>
            </div>
          )}
        </div>

        {/* Main Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 bg-white dark:bg-[#201A20] p-6 sm:p-10 rounded-3xl border border-softPink/25 shadow-sm">
          
          {/* Left: Gallery */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {/* Main Image Frame */}
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-cream-200 dark:bg-charcoal-700 border border-softPink/30 shadow-md">
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-full object-cover object-top transition-all duration-300"
              />
              <button
                onClick={() => toggleWishlist(product.id)}
                aria-label="Wishlist"
                className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md transition-all ${
                  isFavorited
                    ? "bg-dustyRose text-white shadow-lg"
                    : "bg-white/80 dark:bg-black/50 text-charcoal dark:text-white hover:text-dustyRose"
                }`}
              >
                <Heart className={`w-5 h-5 ${isFavorited ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`relative w-20 h-24 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                      selectedImage === img
                        ? "border-dustyRose ring-2 ring-dustyRose/30"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info & Purchase / Affiliate Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* Category & Rating */}
              <div className="flex items-center justify-between text-xs">
                <span className="px-3 py-1 rounded-full bg-softPink/20 text-dustyRose font-semibold uppercase tracking-wider">
                  {product.marketplace_platform} Partner
                </span>
                <div className="flex items-center gap-1.5 text-amber-500 font-bold">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{product.rating}</span>
                  <span className="text-charcoal/50 dark:text-cream/50">({product.reviews_count} ulasan)</span>
                </div>
              </div>

              {/* Title */}
              <h1 className="font-serif-luxury text-2xl sm:text-3xl md:text-4xl font-normal text-charcoal dark:text-white leading-tight">
                {product.name}
              </h1>

              {/* Price section */}
              <div className="flex items-baseline gap-3 pb-4 border-b border-softPink/20">
                <span className="font-serif-luxury text-3xl font-bold text-dustyRose">
                  {formatRupiah(displayPrice)}
                </span>
                {product.discount_price && (
                  <span className="text-base line-through text-charcoal/40 dark:text-cream/40">
                    {formatRupiah(product.price)}
                  </span>
                )}
                {product.discount_price && (
                  <span className="px-2.5 py-0.5 rounded-full bg-charcoal text-white text-xs font-bold">
                    Diskon {Math.round(((product.price - product.discount_price) / product.price) * 100)}%
                  </span>
                )}
              </div>

              {/* Affiliate Commission Callout Box */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-softPink/20 to-dustyRose/10 border border-dustyRose/30 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-dustyRose uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    Penghasilan Komisi Affiliate ({product.commission_rate}%)
                  </p>
                  <p className="text-xs text-charcoal/70 dark:text-cream/70 mt-0.5">
                    Dapatkan komisi untuk setiap pembelian lewat tautanmu
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400">
                    +{formatRupiah(commAmount)}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-charcoal/80 dark:text-cream/80 leading-relaxed">
                {product.description}
              </p>

              {/* Colors */}
              {product.colors.length > 0 && (
                <div>
                  <span className="text-xs font-semibold text-charcoal dark:text-white block mb-2">
                    Pilihan Warna: <span className="font-normal text-dustyRose">{selectedColor}</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((c) => (
                      <button
                        key={c}
                        onClick={() => setSelectedColor(c)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                          selectedColor === c
                            ? "border-dustyRose bg-dustyRose text-white shadow-sm"
                            : "border-softPink/30 bg-cream dark:bg-charcoal text-charcoal dark:text-cream hover:border-dustyRose"
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Sizes */}
              {product.sizes.length > 0 && (
                <div>
                  <span className="text-xs font-semibold text-charcoal dark:text-white block mb-2">
                    Pilihan Ukuran: <span className="font-normal text-dustyRose">{selectedSize}</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`min-w-10 px-3 py-1.5 rounded-xl text-xs font-semibold border text-center transition-all ${
                          selectedSize === s
                            ? "border-dustyRose bg-dustyRose text-white shadow-sm"
                            : "border-softPink/30 bg-cream dark:bg-charcoal text-charcoal dark:text-cream hover:border-dustyRose"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Action Buttons: Beli Sekarang & Bagikan Link */}
            <div className="mt-8 pt-6 border-t border-softPink/20 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={handleBuyNow}
                  className="py-4 px-6 rounded-2xl bg-charcoal dark:bg-white text-white dark:text-charcoal hover:bg-dustyRose dark:hover:bg-softPink dark:hover:text-charcoal font-semibold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Beli di {product.marketplace_platform}</span>
                </button>

                <button
                  onClick={() => setIsShareModalOpen(true)}
                  className="py-4 px-6 rounded-2xl border-2 border-dustyRose text-dustyRose hover:bg-dustyRose hover:text-white font-semibold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Bagikan & Dapatkan Komisi</span>
                </button>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-2 gap-4 text-[11px] text-charcoal/60 dark:text-cream/60 pt-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>100% Produk Original & Terverifikasi</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-dustyRose shrink-0" />
                  <span>Pengiriman Cepat Seluruh Indonesia</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Product Reviews Section */}
        <div className="mt-16 bg-white dark:bg-[#201A20] p-6 sm:p-10 rounded-3xl border border-softPink/25 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-4 border-b border-softPink/20 gap-4">
            <div>
              <h3 className="font-serif-luxury text-2xl font-bold text-charcoal dark:text-white">
                Ulasan Pembeli & Kreator
              </h3>
              <p className="text-xs text-charcoal/60 dark:text-cream/60 mt-0.5">
                Pengalaman nyata pengguna yang telah memesan busana ini
              </p>
            </div>
            <div className="flex items-center gap-2 bg-cream dark:bg-charcoal px-4 py-2 rounded-2xl border border-softPink/20">
              <Star className="w-5 h-5 text-amber-500 fill-current" />
              <span className="font-serif-luxury text-xl font-bold">{product.rating}</span>
              <span className="text-xs text-charcoal/50 dark:text-cream/50">/ 5.0</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Reviews list */}
            <div className="lg:col-span-7 space-y-4">
              {reviews.length === 0 ? (
                <p className="text-xs text-charcoal/50 dark:text-cream/50 italic py-6">
                  Belum ada ulasan untuk produk ini. Jadilah yang pertama memberikan ulasan!
                </p>
              ) : (
                reviews.map((r) => (
                  <div key={r.id} className="p-4 rounded-2xl bg-cream/70 dark:bg-[#181418] border border-softPink/20">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-softPink text-white font-bold text-xs flex items-center justify-center">
                          {r.user_name.charAt(0)}
                        </div>
                        <span className="text-xs font-semibold text-charcoal dark:text-white">
                          {r.user_name}
                        </span>
                      </div>
                      <div className="flex items-center text-amber-500">
                        {[...Array(r.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-charcoal/80 dark:text-cream/80 leading-relaxed">
                      {r.comment}
                    </p>
                    <span className="text-[10px] text-charcoal/40 dark:text-cream/40 mt-2 block">
                      {formatDate(r.created_at)}
                    </span>
                  </div>
                ))
              )}
            </div>

            {/* Write review form */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-cream dark:bg-[#181418] border border-softPink/25">
              <h4 className="text-sm font-semibold text-charcoal dark:text-white mb-3 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-dustyRose" />
                Tulis Ulasan Anda
              </h4>
              <form onSubmit={handleReviewSubmit} className="space-y-3">
                <div>
                  <label className="text-xs text-charcoal/70 dark:text-cream/70 block mb-1">
                    Rating Bintang:
                  </label>
                  <div className="flex items-center gap-1.5 text-amber-500">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setReviewRating(star)}
                        className="p-1 hover:scale-110 transition-transform"
                      >
                        <Star className={`w-5 h-5 ${star <= reviewRating ? "fill-current" : "text-charcoal/20"}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs text-charcoal/70 dark:text-cream/70 block mb-1">
                    Nama Anda:
                  </label>
                  <input
                    type="text"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    required
                    placeholder="Nama lengkap atau username"
                    className="w-full px-3 py-2 text-xs bg-white dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                  />
                </div>

                <div>
                  <label className="text-xs text-charcoal/70 dark:text-cream/70 block mb-1">
                    Komentar / Pengalaman:
                  </label>
                  <textarea
                    rows={3}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    required
                    placeholder="Bagikan pendapatmu tentang bahan, cuttingan, atau kecocokan warna..."
                    className="w-full px-3 py-2 text-xs bg-white dark:bg-charcoal border border-softPink/30 rounded-xl focus:outline-none focus:border-dustyRose"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingReview}
                  className="w-full py-2.5 rounded-xl bg-dustyRose hover:bg-softPink text-white hover:text-charcoal text-xs font-semibold transition-colors"
                >
                  {isSubmittingReview ? "Mengirim..." : "Kirim Ulasan"}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-semibold tracking-widest uppercase text-dustyRose">
                  Rekomendasi Lainnya
                </span>
                <h3 className="font-serif-luxury text-2xl sm:text-3xl font-normal text-charcoal dark:text-white mt-0.5">
                  Produk Terkait yang Mungkin Kamu Suka
                </h3>
              </div>
              <Link href="/catalog" className="text-xs font-semibold text-dustyRose hover:underline">
                Lihat Semua
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Share Modal */}
      {isShareModalOpen && (
        <ShareAffiliateModal
          product={product}
          isOpen={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
        />
      )}
    </div>
  );
}
