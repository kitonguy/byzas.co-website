/*
  # Security Fixes - Remove Unused Indexes, Consolidate Policies, Fix Function Search Path

  ## 1. Drop Unused Indexes
  Removes database indexes that are not being used, reducing maintenance overhead:
    - `idx_quote_requests_created` on quote_requests
    - `idx_quote_requests_status` on quote_requests
    - `idx_blog_posts_category` on blog_posts
    - `idx_contact_submissions_created_at` on contact_submissions
    - `idx_contact_submissions_status` on contact_submissions

  ## 2. Consolidate Duplicate RLS Policies
  Removes duplicate permissive policies and keeps single, well-named policies:
    - **blog_posts**: Consolidates "Published blog posts are viewable by everyone" and "Published blog posts viewable"
    - **quote_requests**: Consolidates "Anyone can submit quote requests" and "Anyone can submit quotes"

  ## 3. Fix Function Search Path
  Updates `update_updated_at_column` function to use immutable search_path for security:
    - Adds `SET search_path = ''` to prevent search path manipulation attacks
    - Adds `SECURITY DEFINER` for proper privilege execution

  ## Security Impact
    - Reduces attack surface by removing unused indexes
    - Eliminates policy confusion by having single clear policies
    - Prevents potential SQL injection via search_path manipulation
*/

-- =====================================================
-- PART 1: DROP UNUSED INDEXES
-- =====================================================

DROP INDEX IF EXISTS idx_quote_requests_created;
DROP INDEX IF EXISTS idx_quote_requests_status;
DROP INDEX IF EXISTS idx_blog_posts_category;
DROP INDEX IF EXISTS idx_contact_submissions_created_at;
DROP INDEX IF EXISTS idx_contact_submissions_status;

-- =====================================================
-- PART 2: CONSOLIDATE DUPLICATE RLS POLICIES
-- =====================================================

-- Fix blog_posts duplicate SELECT policies
DROP POLICY IF EXISTS "Published blog posts are viewable by everyone" ON blog_posts;
DROP POLICY IF EXISTS "Published blog posts viewable" ON blog_posts;

-- Create single consolidated policy for blog_posts
CREATE POLICY "Published blog posts are publicly viewable"
  ON blog_posts
  FOR SELECT
  TO public
  USING (published = true);

-- Fix quote_requests duplicate INSERT policies
DROP POLICY IF EXISTS "Anyone can submit quote requests" ON quote_requests;
DROP POLICY IF EXISTS "Anyone can submit quotes" ON quote_requests;

-- Create single consolidated policy for quote_requests
CREATE POLICY "Public can submit quote requests"
  ON quote_requests
  FOR INSERT
  TO public
  WITH CHECK (true);

-- =====================================================
-- PART 3: FIX FUNCTION SEARCH PATH VULNERABILITY
-- =====================================================

-- Recreate function with secure search_path
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$function$;