/*
  # Remove All Variations of Hard-coded Related Articles Sections

  1. Changes
    - Removes all variations of hard-coded "Related Articles" HTML sections
    - Handles both </section> and </div> closing tags
    - Uses multiple patterns to catch all variations

  2. Notes
    - The dynamic Related Articles cards in BlogPost.tsx remain unchanged
    - This comprehensive cleanup ensures no duplicate sections remain
*/

-- Remove Related Articles sections that end with </section>
UPDATE blog_posts
SET content = REGEXP_REPLACE(
  content,
  '<!-- Related Articles -->.*?</section>',
  '',
  'gs'
)
WHERE content LIKE '%<!-- Related Articles -->%'
  AND content LIKE '%</section>%'
  AND published = true;

-- Remove Related Articles sections that end with </div>
UPDATE blog_posts
SET content = REGEXP_REPLACE(
  content,
  '<!-- Related Articles -->[\s\S]*?</div>\s*</div>',
  '',
  'g'
)
WHERE content LIKE '%<!-- Related Articles -->%'
  AND published = true;

-- Alternative pattern: Remove from "Related Articles" heading to end of content
UPDATE blog_posts
SET content = REGEXP_REPLACE(
  content,
  '<h[23][^>]*>Related Articles</h[23]>[\s\S]*$',
  '',
  'g'
)
WHERE content LIKE '%Related Articles%'
  AND published = true;

-- Verify cleanup
SELECT
  slug,
  title,
  CASE
    WHEN content LIKE '%Related Articles%' THEN 'Still has text'
    ELSE 'Cleaned'
  END as status,
  LENGTH(content) as content_length
FROM blog_posts
WHERE published = true
ORDER BY published_date DESC;
