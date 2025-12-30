/*
  # Remove Hard-coded Related Articles Sections from Blog Posts

  1. Changes
    - Removes the hard-coded "Related Articles" HTML sections from all blog post content
    - Keeps all other content intact (intro, body, images, FAQ, conclusion, author bio)
    - Ensures clean HTML without duplicate Related Articles sections

  2. Notes
    - The dynamic Related Articles cards in BlogPost.tsx component remain unchanged
    - This migration only cleans the stored HTML content in the database
    - Removes from `<!-- Related Articles -->` comment through the closing `</section>` tag
*/

-- Remove hard-coded Related Articles section from all blog posts
UPDATE blog_posts
SET content = REGEXP_REPLACE(
  content,
  '<!-- Related Articles -->.*?</section>',
  '',
  'gs'
)
WHERE content LIKE '%<!-- Related Articles -->%'
  AND published = true;

-- Verify the update
SELECT
  slug,
  title,
  CASE
    WHEN content LIKE '%<!-- Related Articles -->%' THEN 'Still has Related Articles'
    ELSE 'Cleaned'
  END as status
FROM blog_posts
WHERE published = true
ORDER BY published_date DESC;
