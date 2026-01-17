/*
  # Fix RLS Security Vulnerabilities

  ## Summary
  This migration addresses critical security vulnerabilities in RLS policies for contact_submissions and quote_requests tables.

  ## Changes

  ### 1. contact_submissions Table
  - **DROP** insecure INSERT policy "Anyone can submit contact forms" (allows unrestricted submissions)
  - **DROP** insecure UPDATE policy "Authenticated users can update submissions" (allows any authenticated user to modify any submission)
  - **DROP** insecure SELECT policy "Authenticated users can view submissions" (allows any authenticated user to view all submissions)
  - **CREATE** new INSERT policy with rate limiting via database function
  - **CREATE** new UPDATE policy restricted to service role only
  - **CREATE** new SELECT policy restricted to service role only

  ### 2. quote_requests Table
  - **DROP** insecure INSERT policy "Public can submit quote requests" (allows unrestricted submissions)
  - **CREATE** new INSERT policy with rate limiting via database function
  - **CREATE** SELECT policy for service role only

  ### 3. Rate Limiting
  - Implements IP-based rate limiting: maximum 5 submissions per IP address per hour
  - Prevents spam and abuse attacks
  - Applies to both contact_submissions and quote_requests

  ## Security Impact
  - **Before**: Anyone could submit unlimited forms and authenticated users could modify/view all submissions
  - **After**: Rate-limited submissions, admin-only access to view/modify data
  - **Risk Reduction**: Prevents spam attacks, unauthorized data access, and data tampering
*/

-- =====================================================
-- STEP 1: Drop all insecure RLS policies
-- =====================================================

-- Drop insecure policies on contact_submissions
DROP POLICY IF EXISTS "Anyone can submit contact forms" ON contact_submissions;
DROP POLICY IF EXISTS "Authenticated users can update submissions" ON contact_submissions;
DROP POLICY IF EXISTS "Authenticated users can view submissions" ON contact_submissions;

-- Drop insecure policy on quote_requests
DROP POLICY IF EXISTS "Public can submit quote requests" ON quote_requests;


-- =====================================================
-- STEP 2: Create rate limiting function for submissions
-- =====================================================

-- Function to check submission rate limit (5 per hour per IP)
CREATE OR REPLACE FUNCTION check_submission_rate_limit(
  table_name text,
  ip_addr text
) RETURNS boolean AS $$
DECLARE
  submission_count int;
BEGIN
  -- Count submissions from this IP in the last hour
  EXECUTE format(
    'SELECT COUNT(*) FROM %I WHERE ip_address = $1 AND created_at > NOW() - INTERVAL ''1 hour''',
    table_name
  ) INTO submission_count USING ip_addr;
  
  -- Allow if less than 5 submissions in the last hour
  RETURN submission_count < 5;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;


-- =====================================================
-- STEP 3: Create secure RLS policies for contact_submissions
-- =====================================================

-- INSERT: Allow submissions with rate limiting (5 per hour per IP)
CREATE POLICY "Rate-limited contact form submissions"
  ON contact_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    -- Rate limit check: max 5 submissions per IP per hour
    check_submission_rate_limit('contact_submissions', ip_address)
    -- Additional validation: ensure required fields are not empty
    AND full_name IS NOT NULL 
    AND trim(full_name) != ''
    AND email IS NOT NULL 
    AND trim(email) != ''
    AND message IS NOT NULL 
    AND trim(message) != ''
  );

-- SELECT: Only service role can view submissions
CREATE POLICY "Service role can view all contact submissions"
  ON contact_submissions
  FOR SELECT
  TO service_role
  USING (true);

-- UPDATE: Only service role can update submissions
CREATE POLICY "Service role can update contact submissions"
  ON contact_submissions
  FOR UPDATE
  TO service_role
  USING (true)
  WITH CHECK (true);

-- DELETE: Only service role can delete submissions
CREATE POLICY "Service role can delete contact submissions"
  ON contact_submissions
  FOR DELETE
  TO service_role
  USING (true);


-- =====================================================
-- STEP 4: Create secure RLS policies for quote_requests
-- =====================================================

-- INSERT: Allow quote requests with rate limiting (5 per hour per IP)
CREATE POLICY "Rate-limited quote request submissions"
  ON quote_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    -- Rate limit check: max 5 submissions per IP per hour
    check_submission_rate_limit('quote_requests', 
      COALESCE(
        current_setting('request.headers', true)::json->>'x-real-ip',
        current_setting('request.headers', true)::json->>'x-forwarded-for',
        inet_client_addr()::text
      )
    )
    -- Additional validation: ensure required fields are not empty
    AND pickup_location IS NOT NULL 
    AND trim(pickup_location) != ''
    AND dropoff_location IS NOT NULL 
    AND trim(dropoff_location) != ''
    AND passenger_name IS NOT NULL 
    AND trim(passenger_name) != ''
    AND passenger_email IS NOT NULL 
    AND trim(passenger_email) != ''
  );

-- SELECT: Only service role can view quote requests
CREATE POLICY "Service role can view all quote requests"
  ON quote_requests
  FOR SELECT
  TO service_role
  USING (true);

-- UPDATE: Only service role can update quote requests
CREATE POLICY "Service role can update quote requests"
  ON quote_requests
  FOR UPDATE
  TO service_role
  USING (true)
  WITH CHECK (true);

-- DELETE: Only service role can delete quote requests
CREATE POLICY "Service role can delete quote requests"
  ON quote_requests
  FOR DELETE
  TO service_role
  USING (true);


-- =====================================================
-- STEP 5: Add IP address column to quote_requests if missing
-- =====================================================

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'quote_requests' AND column_name = 'ip_address'
  ) THEN
    ALTER TABLE quote_requests ADD COLUMN ip_address text;
  END IF;
END $$;


-- =====================================================
-- STEP 6: Grant necessary permissions
-- =====================================================

-- Grant execute permission on rate limiting function
GRANT EXECUTE ON FUNCTION check_submission_rate_limit(text, text) TO anon, authenticated;

-- Ensure RLS is enabled on both tables
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;


-- =====================================================
-- VERIFICATION QUERIES (for documentation)
-- =====================================================

-- Verify policies are correctly applied:
-- SELECT tablename, policyname, cmd, qual, with_check 
-- FROM pg_policies 
-- WHERE tablename IN ('contact_submissions', 'quote_requests');
