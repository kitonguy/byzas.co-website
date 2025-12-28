/*
  # BYZAS.CO Database Schema

  ## New Tables
  - blog_posts: Stores blog articles with SEO metadata
  - quote_requests: Stores customer quote requests

  ## Security
  - Enable RLS on both tables
  - Public read for published blogs
  - Public write for quote submissions
*/

CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  featured_image_url text,
  content text NOT NULL,
  excerpt text,
  author text NOT NULL,
  category text,
  published_date timestamptz DEFAULT now(),
  updated_date timestamptz DEFAULT now(),
  meta_title text,
  meta_description text,
  meta_keywords text,
  read_time_minutes integer DEFAULT 5,
  published boolean DEFAULT false
);

CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pickup_location text NOT NULL,
  dropoff_location text NOT NULL,
  pickup_date date NOT NULL,
  pickup_time time NOT NULL,
  selected_vehicle text NOT NULL,
  passenger_count integer NOT NULL,
  passenger_name text NOT NULL,
  passenger_email text NOT NULL,
  passenger_phone text NOT NULL,
  special_requests text,
  needs_nda boolean DEFAULT false,
  protection_consultation boolean DEFAULT false,
  armored_inquiry boolean DEFAULT false,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now(),
  responded_at timestamptz,
  notes text
);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Published blog posts viewable" ON blog_posts FOR SELECT USING (published = true);
CREATE POLICY "Anyone can submit quotes" ON quote_requests FOR INSERT WITH CHECK (true);
