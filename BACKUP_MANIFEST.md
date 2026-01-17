# Project Backup Manifest
**Timestamp:** 2025-12-29 02:48:39 UTC
**Backup File:** project-backup-20251229-024839.tar.gz
**Backup Location:** public/ (accessible via web browser)
**Backup Size:** 123KB (compressed, excludes node_modules and dist)

## Project Details
- **Name:** Byzas VIP Chauffeur & Executive Protection Services
- **Type:** React + TypeScript + Vite Application
- **Node Environment:** Production-ready

## Core Technologies
- React 18.3.1
- TypeScript 5.5.3
- Vite 5.4.2
- Tailwind CSS 3.4.1
- React Router DOM 7.11.0
- Supabase Client 2.57.4

## Key Features
- Multi-page chauffeur service website
- Blog system with Supabase backend
- Contact form with email notifications (Netlify Functions)
- SEO optimized with meta tags and schema markup
- KVKK compliance pages
- Responsive design with Framer Motion animations
- Interactive maps with Leaflet
- WhatsApp integration

## Database
- **Platform:** Supabase (PostgreSQL)
- **Tables:**
  - `blogs` - Blog articles with SEO metadata
  - `quote_requests` - Quote request submissions
  - `contact_submissions` - Contact form submissions
- **Migrations:** 6 migration files applied
- **Security:** Row Level Security (RLS) enabled on all tables

## Deployment Configuration
- **Platform:** Netlify
- **Build Command:** npm run build
- **Publish Directory:** dist
- **Edge Functions:** send-email (nodemailer integration)

## Environment Variables Required
```
VITE_SUPABASE_URL=<your-supabase-url>
VITE_SUPABASE_ANON_KEY=<your-supabase-anon-key>
VITE_NETLIFY_FUNCTION_URL=<your-netlify-function-url>
```

## File Structure
```
project/
├── public/                    # Static assets (images, sitemap, robots.txt)
├── src/
│   ├── components/           # React components
│   │   ├── Layout/          # Header, Footer, WhatsAppButton
│   │   └── Shared/          # Reusable components
│   ├── data/                # Static data (blog posts)
│   ├── lib/                 # Supabase client configuration
│   ├── pages/               # Page components
│   └── services/            # Utility services
├── supabase/
│   └── migrations/          # Database migration files
├── netlify/
│   └── functions/           # Serverless functions
├── Configuration files      # Vite, TypeScript, Tailwind configs
└── Documentation           # README, DEPLOYMENT, guides
```

## Restoration Instructions
1. Extract the backup archive:
   ```bash
   tar -xzf project-backup-20251229-024839.tar.gz
   ```

2. Navigate to project directory:
   ```bash
   cd project
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Create .env file with required environment variables

5. Run development server:
   ```bash
   npm run dev
   ```

6. Build for production:
   ```bash
   npm run build
   ```

## Database Restoration
All database migrations are included in `supabase/migrations/` directory.
To restore database schema:
1. Set up new Supabase project
2. Apply migrations in chronological order
3. Update environment variables with new Supabase credentials

## Notes
- node_modules excluded from backup (reinstall with npm install)
- dist folder excluded (rebuild with npm run build)
- .git folder excluded (version control history not included)
- All source code, configurations, and assets are preserved
- Database schema preserved in migration files
- Blog content can be re-populated from migration files

## Verification
Last successful build: 2025-12-29 02:48
All TypeScript types validated
All production assets generated successfully

## Download Instructions
The backup file is now available in the public folder and can be accessed via:
- Direct file access from the Files panel (left sidebar)
- Web browser: http://localhost:5173/project-backup-20251229-024839.tar.gz (when dev server is running)
- Download from deployed site: https://your-domain.com/project-backup-20251229-024839.tar.gz
