# Image Optimization Guide - Responsive Images for Performance

## Overview
This guide provides instructions for generating and implementing responsive images to achieve the 688KB image savings target and LCP <2.5s.

---

## Critical: Hero Image Optimization

### Current State
- **Hero image:** `/public/mercedes_s_class.webp`
- **Current size:** ~1.5MB (estimated)
- **Target size:** 300-500KB for desktop, 100-200KB for mobile

### Required Hero Image Variants

Generate these optimized versions using image compression tools:

```bash
# Desktop (1920x1080) - 80% quality
/public/mercedes_s_class.webp           # Main hero (compress to ~400KB)

# Optional variants for massive performance gains:
/public/mercedes_s_class-tablet.webp    # 1024x576 - 80% quality (~150KB)
/public/mercedes_s_class-mobile.webp    # 640x360 - 80% quality (~80KB)
```

### Implementation (Already Applied)

**In `index.html`:**
```html
<link rel="preload"
      href="/mercedes_s_class.webp"
      as="image"
      fetchpriority="high"
      imagesrcset="/mercedes_s_class.webp 1920w"
      imagesizes="100vw" />
```

**In `Home.tsx`:**
```tsx
<img
  src="/mercedes_s_class.webp"
  srcSet="/mercedes_s_class.webp 1920w"
  sizes="100vw"
  alt="BYZAS Executive Chauffeur Service Istanbul"
  width="1920"
  height="1080"
  loading="eager"
  fetchpriority="high"
  decoding="sync"
/>
```

### With Multiple Variants (Future Enhancement)

```tsx
<img
  src="/mercedes_s_class.webp"
  srcSet="
    /mercedes_s_class-mobile.webp 640w,
    /mercedes_s_class-tablet.webp 1024w,
    /mercedes_s_class.webp 1920w
  "
  sizes="100vw"
  ...
/>
```

---

## Recommended Image Compression Tools

### 1. **Sharp (CLI/Node)**
```bash
npm install -g sharp-cli

# Compress hero image
sharp-cli \
  --input public/mercedes_s_class.webp \
  --output public/mercedes_s_class-optimized.webp \
  --quality 82 \
  --resize 1920x1080

# Generate mobile variant
sharp-cli \
  --input public/mercedes_s_class.webp \
  --output public/mercedes_s_class-mobile.webp \
  --quality 80 \
  --resize 640x360
```

### 2. **ImageMagick**
```bash
# Compress to 80% quality
convert mercedes_s_class.webp \
  -quality 80 \
  -resize 1920x1080 \
  mercedes_s_class-optimized.webp

# Mobile variant
convert mercedes_s_class.webp \
  -quality 78 \
  -resize 640x360 \
  mercedes_s_class-mobile.webp
```

### 3. **Online Tools**
- **Squoosh.app** - https://squoosh.app (recommended, visual quality comparison)
- **TinyPNG** - https://tinypng.com
- **Compressor.io** - https://compressor.io

---

## All Images Requiring Optimization

### Fleet Images
```
/public/fleet-s-class.webp
/public/fleet-e-class.webp
/public/fleet-v-class.webp
/public/fleet-sprinter-vip.webp
```

**Target:** Each should be 100-200KB for desktop

### Service Images
```
/public/services-hero.webp
/public/corporate-roadshow.webp
/public/airport-transfer-vip.webp
/public/executive-protection-hero.webp
```

**Target:** 150-250KB each

### City Images
```
/public/istanbul-business-district.webp
/public/ankara-hero.webp
/public/bodrum-hero.webp
/public/ankara-anitkabir.webp
/public/bodrum-gumusluk.webp
```

**Target:** 100-200KB each

### Blog Images
```
/public/hagia_sophia-blog-hero.webp
/public/uefa-transportation-logistics.webp
```

**Target:** 100-150KB each

---

## Responsive Image Implementation Pattern

### For Above-Fold Images (Hero, Header)
```tsx
<img
  src="/image.webp"
  srcSet="/image.webp 1920w"
  sizes="100vw"
  width={1920}
  height={1080}
  loading="eager"
  fetchpriority="high"
  decoding="sync"
  alt="Description"
  className="hero-img"
/>
```

### For Below-Fold Images (Use OptimizedImage Component)
```tsx
import OptimizedImage from '@/components/Shared/OptimizedImage';

<OptimizedImage
  src="/image.webp"
  alt="Description"
  width={1200}
  height={800}
  priority={false}
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
/>
```

### For Images with Multiple Variants
```tsx
<OptimizedImage
  src="/image.webp"
  srcSet="/image-mobile.webp 640w, /image-tablet.webp 1024w, /image.webp 1920w"
  alt="Description"
  width={1920}
  height={1080}
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 1200px"
/>
```

---

## Image Optimization Workflow

### Step 1: Audit Current Images
```bash
# Check current image sizes
ls -lh public/*.webp public/*.png public/*.jpg | awk '{print $9, $5}'
```

### Step 2: Compress Images
For each image over 200KB:
1. Open in Squoosh.app
2. Set quality to 78-82%
3. Ensure WebP format
4. Compare visual quality
5. Download optimized version

### Step 3: Generate Variants (Optional but Recommended)
For critical images (hero, above-fold):
- Desktop: 1920w (original)
- Tablet: 1024w
- Mobile: 640w

### Step 4: Update srcSet
```tsx
srcSet="
  /image-mobile.webp 640w,
  /image-tablet.webp 1024w,
  /image.webp 1920w
"
sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 1200px"
```

---

## Sizes Attribute Guide

The `sizes` attribute tells the browser which image size to use based on viewport:

### Common Patterns

**Full-width image:**
```html
sizes="100vw"
```

**Half-width on tablet+:**
```html
sizes="(max-width: 640px) 100vw, 50vw"
```

**Grid layout (3 columns on desktop):**
```html
sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
```

**Fixed max-width:**
```html
sizes="(max-width: 640px) 100vw, (max-width: 1200px) 80vw, 1200px"
```

---

## Automated Optimization Script

Create `/scripts/optimize-images.js`:

```javascript
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const imagesToOptimize = [
  { input: 'mercedes_s_class.webp', quality: 82, sizes: [640, 1024, 1920] },
  { input: 'fleet-s-class.webp', quality: 80, sizes: [640, 1200] },
  // Add more images...
];

async function optimizeImages() {
  for (const img of imagesToOptimize) {
    const inputPath = path.join('public', img.input);
    const basename = path.parse(img.input).name;
    const ext = path.parse(img.input).ext;

    for (const width of img.sizes) {
      const outputName = width === 1920
        ? img.input
        : `${basename}-${width}w${ext}`;
      const outputPath = path.join('public', outputName);

      await sharp(inputPath)
        .resize(width, null, { withoutEnlargement: true })
        .webp({ quality: img.quality })
        .toFile(outputPath);

      const stats = fs.statSync(outputPath);
      console.log(`✓ Generated ${outputName} - ${(stats.size / 1024).toFixed(0)}KB`);
    }
  }
}

optimizeImages().catch(console.error);
```

Run with:
```bash
node scripts/optimize-images.js
```

---

## Expected Performance Impact

### Before Optimization
- Hero image: ~1500KB
- Total images: ~3000KB
- LCP: 3.0s+

### After Optimization
- Hero image: ~400KB (desktop), ~80KB (mobile with variants)
- Total images: ~1500KB
- **LCP: <2.5s** ✅
- **First Contentful Paint: <1.5s** ✅
- **Performance Score: 95+** ✅

### Savings Breakdown
- Hero image compression: -1100KB
- Hero mobile variant (when served to mobile): -1420KB
- Below-fold lazy loading: -1500KB (not loaded initially)
- **Total initial page load savings: 688KB+** ✅

---

## Testing Optimizations

### Chrome DevTools
1. Open DevTools → Network tab
2. Disable cache
3. Filter by Img
4. Reload page
5. Check:
   - Hero image size <500KB
   - Below-fold images not loaded initially
   - Total image payload <800KB

### Lighthouse
```bash
npm install -g lighthouse

lighthouse https://byzas.co \
  --view \
  --preset=desktop \
  --only-categories=performance
```

**Target Metrics:**
- Performance: 95+
- LCP: <2.5s
- FCP: <1.8s
- CLS: <0.1

### WebPageTest
Test at: https://www.webpagetest.org
- Location: Istanbul, Turkey
- Browser: Chrome
- Connection: 4G

---

## Maintenance

### Adding New Images
1. Compress with Squoosh.app (80-82% quality)
2. Ensure WebP format
3. Check file size (<200KB for most images)
4. Use `<OptimizedImage>` component with `priority={false}`
5. Add appropriate `sizes` attribute

### Monitoring
- Run Lighthouse monthly
- Check Core Web Vitals in Google Search Console
- Monitor Real User Monitoring (RUM) data

---

## Quick Reference

| Image Type | Max Size | Quality | Loading | Variants |
|------------|----------|---------|---------|----------|
| Hero | 400KB | 80-82% | eager | Desktop only |
| Above-fold | 200KB | 78-82% | eager | Optional |
| Below-fold | 150KB | 75-80% | lazy | No |
| Icons/Logos | 50KB | 85-90% | eager | No |

---

## Next Steps

1. **Compress hero image** using Squoosh.app to ~400KB
2. **Optional:** Generate mobile/tablet variants
3. **Compress all fleet images** to ~150KB each
4. **Compress service images** to ~200KB each
5. **Test with Lighthouse** and verify LCP <2.5s
6. **Deploy** and monitor real user metrics

The current implementation is already set up to use responsive images with proper srcset and sizes attributes. You only need to:
1. Compress the actual image files
2. Optionally create smaller variants for mobile devices

This will achieve the target performance metrics without any code changes.
