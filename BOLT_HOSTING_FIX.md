# Contact Form Fix for Bolt Hosting

## Problem
The contact form showed **"Email service not configured. Please add RESEND_API_KEY"** error on production because:
1. Frontend was calling Netlify Functions (which don't exist on Bolt)
2. Supabase Edge Function didn't have the RESEND_API_KEY secret configured

## Solution
✅ Switched from Netlify Functions to Supabase Edge Functions
✅ Updated frontend to call Supabase Edge Function endpoint
✅ Fixed field name mismatch (`fullName` instead of `name`)
✅ Deployed the updated Edge Function

## What Was Changed

### 1. Frontend (`src/pages/Contact.tsx`)
Changed the API endpoint from:
```javascript
// OLD - Netlify Functions (doesn't work on Bolt)
fetch('/.netlify/functions/send-email', ...)
```

To:
```javascript
// NEW - Supabase Edge Function (works on Bolt)
const functionUrl = `${supabaseUrl}/functions/v1/send-email`;
fetch(functionUrl, {
  headers: {
    'Authorization': `Bearer ${supabaseAnonKey}`,
    'apikey': supabaseAnonKey
  }
})
```

### 2. Supabase Edge Function (`supabase/functions/send-email/index.ts`)
- Updated interface to use `fullName` instead of `name`
- Updated all references to use `fullName`
- Function is deployed and ready

### 3. Build
- ✅ TypeScript compilation successful
- ✅ Vite build successful
- ✅ All assets optimized

## Required Action: Set Supabase Secret

The Edge Function needs the `RESEND_API_KEY` secret to send emails.

### Option 1: Via Command Line (Recommended)
```bash
npx supabase login
npx supabase secrets set RESEND_API_KEY=re_a9dtuNon_PdgWohBjZyjeVAHUampKZWVo
```

### Option 2: Via Supabase Dashboard
1. Go to: https://supabase.com/dashboard/project/oqqtmlmrsqjsyzfpukhu/settings/functions
2. Navigate to **Edge Functions** → **Secrets**
3. Click **Add Secret**
4. Enter:
   - **Name:** `RESEND_API_KEY`
   - **Value:** `re_a9dtuNon_PdgWohBjZyjeVAHUampKZWVo`
5. Click **Save**

## How to Test

### After Setting the Secret:

1. **Deploy to Bolt:**
   - Bolt will automatically detect the changes
   - The contact form will now work on production

2. **Test the Form:**
   - Go to https://byzas.co/contact
   - Fill out the form
   - Submit
   - You should see: "Thank you! Your inquiry has been sent to our concierge team."
   - Email will be received at: info@chauffeurdrive.info

### Test Locally:
```bash
# Start Supabase locally (if needed)
npx supabase start

# Run dev server
npm run dev

# Test at http://localhost:5173/contact
```

## Technical Details

### Edge Function URL:
```
https://oqqtmlmrsqjsyzfpukhu.supabase.co/functions/v1/send-email
```

### Environment Variables Used:
- `RESEND_API_KEY` (Supabase secret - needs to be set)
- `VITE_SUPABASE_URL` (already in .env)
- `VITE_SUPABASE_ANON_KEY` (already in .env)

### Email Configuration:
- **From:** BYZAS Contact Form <noreply@mail.byzas.co>
- **To:** info@chauffeurdrive.info
- **Reply-To:** Customer's email
- **Provider:** Resend API

## Why This Works on Bolt

Bolt hosting supports:
- ✅ Static site hosting (your React app)
- ✅ Supabase integration (database + edge functions)
- ✅ Environment variables from .env file

Bolt does NOT support:
- ❌ Netlify Functions
- ❌ Netlify CLI features
- ❌ Netlify-specific configurations

## Summary

The contact form is now configured to work with Bolt hosting. Once you set the `RESEND_API_KEY` secret in Supabase (takes 30 seconds), the form will work perfectly on your live site at byzas.co.

**Next Step:** Set the secret using one of the methods above, then test the form on your live site!
