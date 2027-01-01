-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Admin Users Table
CREATE TABLE admin_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255),
    role VARCHAR(50) DEFAULT 'admin',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Website Settings Table
CREATE TABLE website_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    site_name VARCHAR(255) DEFAULT 'EvitReviews',
    tagline VARCHAR(255) DEFAULT 'Smart Choices. Better Products. Everyday.',
    logo_url TEXT,
    favicon_url TEXT,
    primary_color VARCHAR(7) DEFAULT '#102a43',
    secondary_color VARCHAR(7) DEFAULT '#ffffff',
    accent_color VARCHAR(7) DEFAULT '#f97316',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Navigation Items Table
CREATE TABLE navigation_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    label VARCHAR(255) NOT NULL,
    link VARCHAR(255) NOT NULL,
    order_index INTEGER DEFAULT 0,
    parent_id UUID REFERENCES navigation_items(id) ON DELETE CASCADE,
    is_dropdown BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Homepage Sections Table
CREATE TABLE homepage_sections (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    section_name VARCHAR(255) NOT NULL,
    section_type VARCHAR(50) NOT NULL,
    content JSONB,
    is_visible BOOLEAN DEFAULT true,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Categories Table
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    image_url TEXT,
    icon VARCHAR(50),
    order_index INTEGER DEFAULT 0,
    is_visible BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Articles Table
CREATE TABLE articles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(500) NOT NULL,
    slug VARCHAR(500) UNIQUE NOT NULL,
    excerpt TEXT,
    content JSONB,
    featured_image_url TEXT,
    article_type VARCHAR(50) DEFAULT 'review',
    status VARCHAR(50) DEFAULT 'draft',
    category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    author_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    seo_title VARCHAR(500),
    meta_description TEXT,
    published_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Products Table
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(500) NOT NULL,
    short_description TEXT,
    image_url TEXT,
    category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    specifications JSONB,
    amazon_product_url TEXT,
    affiliate_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Article Products Junction Table
CREATE TABLE article_products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    is_main_product BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(article_id, product_id)
);

-- Article FAQs Table
CREATE TABLE article_faqs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Article Comparison Items Table
CREATE TABLE article_comparisons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    comparison_data JSONB,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Media Assets Table
CREATE TABLE media_assets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    filename VARCHAR(500) NOT NULL,
    original_filename VARCHAR(500),
    mime_type VARCHAR(100),
    file_size INTEGER,
    url TEXT NOT NULL,
    storage_path TEXT,
    alt_text TEXT,
    uploaded_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Newsletter Subscribers Table
CREATE TABLE newsletter_subscribers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    is_active BOOLEAN DEFAULT true,
    subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    unsubscribed_at TIMESTAMP WITH TIME ZONE
);

-- Footer Links Table
CREATE TABLE footer_links (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    column_name VARCHAR(100) NOT NULL,
    label VARCHAR(255) NOT NULL,
    link VARCHAR(255) NOT NULL,
    order_index INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Social Media Links Table
CREATE TABLE social_media_links (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    platform VARCHAR(50) NOT NULL,
    url TEXT NOT NULL,
    icon VARCHAR(50),
    order_index INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_articles_slug ON articles(slug);
CREATE INDEX idx_articles_status ON articles(status);
CREATE INDEX idx_articles_category ON articles(category_id);
CREATE INDEX idx_categories_slug ON categories(slug);
CREATE INDEX idx_article_faqs_article ON article_faqs(article_id);
CREATE INDEX idx_article_products_article ON article_products(article_id);
CREATE INDEX idx_article_products_product ON article_products(product_id);

-- Insert default admin user (password: admin123 - should be changed in production)
INSERT INTO admin_users (email, password_hash, name, role)
VALUES ('admin@evitreviews.com', '$2b$10$hzjufT/RUvh5SVqaJMiHZuEIlMi2iYR1rCg6JHeoikm5ApnRS1XvO', 'Admin', 'admin');

-- Insert default website settings
INSERT INTO website_settings (site_name, tagline, primary_color, secondary_color, accent_color)
VALUES ('EvitReviews', 'Smart Choices. Better Products. Everyday.', '#102a43', '#ffffff', '#f97316');

-- Insert default navigation items
INSERT INTO navigation_items (label, link, order_index, is_dropdown) VALUES
('Home', '/', 0, false),
('Categories', '#', 1, true),
('About', '/about', 2, false),
('Contact', '/contact', 3, false);

-- Insert default categories
INSERT INTO categories (name, slug, description, icon, order_index) VALUES
('Electronics', 'electronics', 'Latest electronic gadgets and devices', '🎧', 0),
('Home & Kitchen', 'home-kitchen', 'Home appliances and kitchen essentials', '🏠', 1),
('Computers & Accessories', 'computers-accessories', 'Computers, laptops, and accessories', '💻', 2),
('Health & Personal Care', 'health-personal-care', 'Health and personal care products', '💊', 3),
('Office Products', 'office-products', 'Office supplies and equipment', '📁', 4),
('Outdoor & Sports', 'outdoor-sports', 'Outdoor gear and sports equipment', '⚽', 5);

-- Insert default footer links
INSERT INTO footer_links (column_name, label, link, order_index) VALUES
('Quick Links', 'Home', '/', 0),
('Quick Links', 'Categories', '/categories', 1),
('Quick Links', 'Reviews', '/categories', 2),
('Quick Links', 'Best Lists', '/categories', 3),
('Quick Links', 'Comparisons', '/categories', 4),
('Information', 'About Us', '/about', 0),
('Information', 'Contact Us', '/contact', 1),
('Information', 'Privacy Policy', '/privacy', 2),
('Information', 'Affiliate Disclosure', '/affiliate-disclosure', 3);

-- Insert default social media links
INSERT INTO social_media_links (platform, url, icon, order_index) VALUES
('Facebook', 'https://facebook.com/evitreviews', 'facebook', 0),
('Twitter', 'https://twitter.com/evitreviews', 'twitter', 1),
('Instagram', 'https://instagram.com/evitreviews', 'instagram', 2),
('YouTube', 'https://youtube.com/evitreviews', 'youtube', 3);
