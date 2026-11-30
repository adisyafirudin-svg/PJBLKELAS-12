-- ==============================================================
-- OOTDGrils Affiliate Center - Supabase Database Schema & Seed
-- ==============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES (Extends Supabase Auth)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    full_name TEXT NOT NULL,
    username TEXT UNIQUE NOT NULL,
    role TEXT NOT NULL DEFAULT 'affiliate' CHECK (role IN ('admin', 'affiliate')),
    avatar_url TEXT,
    whatsapp TEXT,
    bio TEXT,
    bank_name TEXT,
    bank_account_number TEXT,
    bank_account_name TEXT,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. CATEGORIES
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    icon TEXT,
    description TEXT,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. PRODUCTS
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT NOT NULL,
    price NUMERIC(12, 2) NOT NULL,
    discount_price NUMERIC(12, 2),
    commission_rate NUMERIC(5, 2) NOT NULL DEFAULT 10.00,
    images TEXT[] NOT NULL DEFAULT '{}',
    sizes TEXT[] NOT NULL DEFAULT '{}',
    colors TEXT[] NOT NULL DEFAULT '{}',
    marketplace_url TEXT NOT NULL,
    marketplace_platform TEXT NOT NULL DEFAULT 'TikTok Shop',
    rating NUMERIC(3, 2) DEFAULT 4.90,
    reviews_count INT DEFAULT 0,
    is_featured BOOLEAN DEFAULT false,
    is_trending BOOLEAN DEFAULT false,
    is_new_arrival BOOLEAN DEFAULT false,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'draft', 'archived')),
    stock INT DEFAULT 100,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. AFFILIATES
CREATE TABLE IF NOT EXISTS public.affiliates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE,
    referral_code TEXT UNIQUE NOT NULL,
    tier TEXT NOT NULL DEFAULT 'Bronze' CHECK (tier IN ('Bronze', 'Silver', 'Gold', 'Diamond')),
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'inactive')),
    total_clicks INT DEFAULT 0,
    total_orders INT DEFAULT 0,
    total_commission NUMERIC(12, 2) DEFAULT 0,
    pending_commission NUMERIC(12, 2) DEFAULT 0,
    approved_commission NUMERIC(12, 2) DEFAULT 0,
    available_balance NUMERIC(12, 2) DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 5. AFFILIATE_LINKS
CREATE TABLE IF NOT EXISTS public.affiliate_links (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    affiliate_id UUID REFERENCES public.affiliates(id) ON DELETE CASCADE,
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
    unique_code TEXT UNIQUE NOT NULL,
    short_url TEXT,
    clicks_count INT DEFAULT 0,
    orders_count INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 6. AFFILIATE_CLICKS
CREATE TABLE IF NOT EXISTS public.affiliate_clicks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    affiliate_id UUID REFERENCES public.affiliates(id) ON DELETE CASCADE,
    link_id UUID REFERENCES public.affiliate_links(id) ON DELETE SET NULL,
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    visitor_ip TEXT,
    user_agent TEXT,
    referer TEXT,
    source_channel TEXT DEFAULT 'Direct',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 7. ORDERS
CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_number TEXT UNIQUE NOT NULL,
    affiliate_id UUID REFERENCES public.affiliates(id) ON DELETE SET NULL,
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    customer_name TEXT,
    amount NUMERIC(12, 2) NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'verified', 'completed', 'cancelled')),
    marketplace TEXT DEFAULT 'TikTok Shop',
    verification_note TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 8. COMMISSIONS
CREATE TABLE IF NOT EXISTS public.commissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    affiliate_id UUID REFERENCES public.affiliates(id) ON DELETE CASCADE,
    order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    amount NUMERIC(12, 2) NOT NULL,
    rate NUMERIC(5, 2) NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'paid', 'rejected')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 9. WITHDRAWALS
CREATE TABLE IF NOT EXISTS public.withdrawals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    affiliate_id UUID REFERENCES public.affiliates(id) ON DELETE CASCADE,
    amount NUMERIC(12, 2) NOT NULL,
    bank_name TEXT NOT NULL,
    bank_account_number TEXT NOT NULL,
    bank_account_name TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    proof_image_url TEXT,
    admin_note TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 10. NOTIFICATIONS
CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type TEXT NOT NULL DEFAULT 'system',
    is_read BOOLEAN DEFAULT false,
    link TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 11. REVIEWS
CREATE TABLE IF NOT EXISTS public.reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
    user_name TEXT NOT NULL,
    user_avatar TEXT,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ==============================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.affiliates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.affiliate_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.affiliate_clicks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.commissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.withdrawals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- Helper Function: Check Admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid() AND role = 'admin'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 1. Profiles Policies
CREATE POLICY "Public read profiles" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id OR public.is_admin());

-- 2. Categories Policies
CREATE POLICY "Public read categories" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Admin manage categories" ON public.categories FOR ALL USING (public.is_admin());

-- 3. Products Policies
CREATE POLICY "Public read products" ON public.products FOR SELECT USING (status = 'active' OR public.is_admin());
CREATE POLICY "Admin manage products" ON public.products FOR ALL USING (public.is_admin());

-- 4. Affiliates Policies
CREATE POLICY "Affiliates read data" ON public.affiliates FOR SELECT USING (user_id = auth.uid() OR public.is_admin());
CREATE POLICY "Users insert own affiliate" ON public.affiliates FOR INSERT WITH CHECK (user_id = auth.uid() OR public.is_admin());
CREATE POLICY "Affiliates update data" ON public.affiliates FOR UPDATE USING (user_id = auth.uid() OR public.is_admin());

-- 5. Affiliate Links Policies
CREATE POLICY "Public read affiliate links" ON public.affiliate_links FOR SELECT USING (true);
CREATE POLICY "Affiliate manage links" ON public.affiliate_links FOR ALL USING (
    EXISTS (SELECT 1 FROM public.affiliates WHERE affiliates.id = affiliate_links.affiliate_id AND affiliates.user_id = auth.uid())
    OR public.is_admin()
);

-- 6. Affiliate Clicks Policies
CREATE POLICY "Public insert clicks" ON public.affiliate_clicks FOR INSERT WITH CHECK (true);
CREATE POLICY "View affiliate clicks" ON public.affiliate_clicks FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.affiliates WHERE affiliates.id = affiliate_clicks.affiliate_id AND affiliates.user_id = auth.uid())
    OR public.is_admin()
);

-- 7. Orders Policies
CREATE POLICY "View orders" ON public.orders FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.affiliates WHERE affiliates.id = orders.affiliate_id AND affiliates.user_id = auth.uid())
    OR public.is_admin()
);
CREATE POLICY "Admin manage orders" ON public.orders FOR ALL USING (public.is_admin());

-- 8. Commissions Policies
CREATE POLICY "View commissions" ON public.commissions FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.affiliates WHERE affiliates.id = commissions.affiliate_id AND affiliates.user_id = auth.uid())
    OR public.is_admin()
);
CREATE POLICY "Admin manage commissions" ON public.commissions FOR ALL USING (public.is_admin());

-- 9. Withdrawals Policies
CREATE POLICY "View withdrawals" ON public.withdrawals FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.affiliates WHERE affiliates.id = withdrawals.affiliate_id AND affiliates.user_id = auth.uid())
    OR public.is_admin()
);
CREATE POLICY "Affiliate create withdrawal" ON public.withdrawals FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM public.affiliates WHERE affiliates.id = withdrawals.affiliate_id AND affiliates.user_id = auth.uid())
    OR public.is_admin()
);
CREATE POLICY "Admin manage withdrawals" ON public.withdrawals FOR UPDATE USING (public.is_admin());

-- 10. Notifications Policies
CREATE POLICY "Read own notifications" ON public.notifications FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Update own notifications" ON public.notifications FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY "Insert notifications" ON public.notifications FOR INSERT WITH CHECK (true);

-- 11. Reviews Policies
CREATE POLICY "Public read reviews" ON public.reviews FOR SELECT USING (true);
CREATE POLICY "Create reviews" ON public.reviews FOR INSERT WITH CHECK (true);

-- ==============================================================
-- AUTOMATIC AUTH TRIGGER
-- ==============================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name, username, role)
    VALUES (
        new.id,
        new.email,
        COALESCE(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
        COALESCE(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
        COALESCE(new.raw_user_meta_data->>'role', 'affiliate')
    )
    ON CONFLICT (id) DO NOTHING;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- ==============================================================
-- SEED DATA (INITIAL DATA INSERTION)
-- ==============================================================

-- Categories Seed
INSERT INTO public.categories (id, name, slug, icon, description, image_url) VALUES
('c1000000-0000-0000-0000-000000000001', 'Atasan', 'atasan', 'Shirt', 'Koleksi blouse feminin, crop top elegan, dan knitwear premium', 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=800&auto=format&fit=crop&q=80'),
('c1000000-0000-0000-0000-000000000002', 'Celana', 'celana', 'Columns', 'Wide leg pants, trousers minimalis, dan linen pants anggun', 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&auto=format&fit=crop&q=80'),
('c1000000-0000-0000-0000-000000000003', 'Rok', 'rok', 'Sparkles', 'Pleated maxi skirt, satin bias cut, dan a-line skirt menawan', 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=800&auto=format&fit=crop&q=80'),
('c1000000-0000-0000-0000-000000000004', 'Dress', 'dress', 'Heart', 'Gaun pesta elegan, floral wrap dress, dan minimalist midi dress', 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80'),
('c1000000-0000-0000-0000-000000000005', 'Hijab', 'hijab', 'Crown', 'Pashmina silk shimmer, pashmina airflow, dan voal paris ultra lembut', 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?w=800&auto=format&fit=crop&q=80'),
('c1000000-0000-0000-0000-000000000006', 'Tas', 'tas', 'ShoppingBag', 'Classic quilted shoulder bag, tote bag kulit, dan micro bag chic', 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80'),
('c1000000-0000-0000-0000-000000000007', 'Sepatu', 'sepatu', 'Footprints', 'Kitten heels, strappy sandals, mule shoes, dan platform loafers', 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&auto=format&fit=crop&q=80'),
('c1000000-0000-0000-0000-000000000008', 'Aksesoris', 'aksesoris', 'Gem', 'Kalung mutiara air tawar, satin hair scrunchie, dan vintage belt', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&auto=format&fit=crop&q=80')
ON CONFLICT (slug) DO NOTHING;

-- Products Seed (Dikosongkan: tambahkan produk baru melalui Admin Dashboard)
