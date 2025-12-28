# BYZAS.CO Deployment Guide

## Overview
This is the production-ready BYZAS.CO luxury chauffeur website built with React, TypeScript, Tailwind CSS, and Supabase.

## Pre-Deployment Checklist

### 1. Email Security Records (DNS Configuration)
Add these DNS records through your domain registrar:

**SPF Record:**
```
Type: TXT
Name: @
Value: v=spf1 include:_spf.google.com ~all
```

**DKIM Record:**
1. Generate DKIM key in Google Workspace Admin Console
2. Add the generated public key as TXT record:
```
Type: TXT
Name: google._domainkey
Value: [Generated DKIM public key from Google Workspace]
```

**DMARC Record:**
```
Type: TXT
Name: _dmarc
Value: v=DMARC1; p=quarantine; rct=100
```

### 2. Google Analytics 4 Setup
Add this script to `index.html` before the closing `</head>` tag:

```html
<!-- Google Analytics 4 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

Replace `G-XXXXXXXXXX` with your actual GA4 measurement ID.

### 3. Domain Configuration
The `public/_redirects` file includes:
- 301 redirects from chauffeurdrive.info to byzas.co
- SPA fallback for React Router

This works automatically on Netlify. For other platforms:
- **Vercel**: Create `vercel.json` (see below)
- **Other**: Configure your web server accordingly

**Vercel Configuration (`vercel.json`):**
```json
{
  "redirects": [
    {
      "source": "https://chauffeurdrive.info/:path*",
      "destination": "https://byzas.co/:path*",
      "permanent": true
    }
  ],
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

## Deployment Steps

### Deploy to Netlify (Recommended)
1. Push code to GitHub
2. Connect repository to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Environment variables are already configured in `.env`

### Deploy to Vercel
1. Push code to GitHub
2. Import project in Vercel
3. Framework: Vite
4. Build command: `npm run build`
5. Output directory: `dist`

## Post-Deployment

### 1. Verify Database
- Blog posts table is created and ready
- Quote requests table is created and ready
- Test quote submission through the Contact page

### 2. Add Blog Content
The database is ready for blog posts. Use Supabase dashboard to add the 5 pillar articles:
1. Istanbul Airport Guide
2. Executive Protection Guide
3. Bodrum Luxury Guide
4. Ankara Business Guide
5. Corporate Roadshows Guide

### 3. SEO Verification
- Submit sitemap to Google Search Console
- Verify all JSON-LD schemas with Google Rich Results Test
- Check mobile responsiveness in PageSpeed Insights
- Target: Mobile LCP < 2.5s, PageSpeed 90+ Mobile / 95+ Desktop

### 4. Test Core Functionality
- [ ] All pages load correctly
- [ ] Navigation works on mobile and desktop
- [ ] Quote engine completes all 4 steps and submits to database
- [ ] WhatsApp button opens chat correctly
- [ ] FAQ accordions expand/collapse smoothly
- [ ] Blog listing displays published posts
- [ ] 301 redirects from old domain work

## Performance Targets
- Mobile LCP: < 2.5 seconds
- Mobile PageSpeed: 90+
- Desktop PageSpeed: 95+
- First Input Delay: < 100ms
- Cumulative Layout Shift: < 0.1

## Support Contacts
- Phone: +90 543 480 8877
- WhatsApp: +90 533 226 2326
