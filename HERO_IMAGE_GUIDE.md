# Hero Image Update Guide

## Current Status

The Home page hero section has been successfully updated with:

✅ **SEO-optimized alt text**: "Mercedes S-Class luxury chauffeur vehicle parked in an elegant setting for VIP transfers in Istanbul"

✅ **Performance optimization**:
   - `loading="eager"` for priority loading
   - `fetchpriority="high"` for LCP optimization

✅ **Professional styling**:
   - `object-cover` and `object-center` for perfect image positioning
   - Dark gradient overlay (`from-black/60 via-black/50 to-black/70`) for optimal text readability
   - Text drop shadows for enhanced contrast

✅ **Full SEO metadata** including Open Graph tags

## Using Your Custom Image

Currently, the hero uses a placeholder Mercedes S-Class image from Pexels. To use your uploaded `mercedes_s_class.jpg`:

### Option 1: Upload to Public Folder (Recommended)
1. Place your `mercedes_s_class.jpg` file in the `/public` folder
2. Update line 124 in `/src/pages/Home.tsx`:
   ```tsx
   src="https://images.pexels.com/photos/5706208/pexels-photo-5706208.jpeg?auto=compress&cs=tinysrgb&w=1920"
   ```
   Replace with:
   ```tsx
   src="/mercedes_s_class.jpg"
   ```

### Option 2: Use Image Hosting Service
1. Upload your image to a CDN or image hosting service
2. Update line 124 with your image URL

### Option 3: Use Supabase Storage
1. Upload to Supabase Storage bucket
2. Get the public URL
3. Update line 124 with the Supabase URL

## File Location

The hero section code is in: `/src/pages/Home.tsx` (lines 122-141)

All SEO attributes, performance optimizations, and styling are already configured and will work perfectly with your custom image.
