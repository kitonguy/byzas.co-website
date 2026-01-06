# Auth DB Connection Strategy - Manual Fix Required

## Issue Description

Your Supabase Auth server is currently configured to use a **fixed number of connections (10)**, which means:
- ❌ Increasing instance size won't improve Auth server performance
- ❌ Connection pool doesn't scale with your infrastructure
- ❌ May lead to connection exhaustion under load

## The Solution: Percentage-Based Allocation

Switch to **percentage-based connection allocation** so your Auth server automatically scales with your database instance.

---

## How to Fix (Step-by-Step)

### Option 1: Supabase Dashboard (Recommended)

#### Step 1: Access Database Settings
1. Go to https://supabase.com/dashboard
2. Click on your project: **byzas-chauffeur-driven**
3. Navigate to **Settings** (left sidebar)
4. Click on **Database** tab

#### Step 2: Find Connection Pooling Settings
1. Scroll down to the **Connection Pooling** section
2. Look for **"Auth Server Pool Configuration"** or similar
3. You should see current setting: `Fixed: 10 connections`

#### Step 3: Change to Percentage-Based
1. Click **Edit** or **Configure** button
2. Switch mode from **Fixed** to **Percentage**
3. Set value to: `10%` (recommended starting point)
4. Click **Save** or **Update**

#### Step 4: Verify Changes
1. Wait 1-2 minutes for changes to propagate
2. Refresh the page
3. Confirm setting shows: `Percentage: 10%`

---

### Option 2: Supabase CLI (Alternative)

If you have the Supabase CLI installed and linked to your project:

```bash
# Update project settings
supabase db pool-mode update --auth-mode percentage --auth-percentage 10

# Verify the change
supabase db pool-mode get
```

---

### Option 3: If Percentage Option is Not Available

Some Supabase plans may not support percentage-based allocation. In this case:

**Increase the fixed connection count based on your instance size:**

```sql
-- For reference, typical connection limits by instance:
-- Micro:   60 total connections  → Set Auth to 15
-- Small:   90 total connections  → Set Auth to 20
-- Medium:  120 total connections → Set Auth to 25
-- Large:   160 total connections → Set Auth to 30
-- XL:      240 total connections → Set Auth to 40
```

**To update via dashboard:**
1. Go to Database Settings → Connection Pooling
2. Change Auth Server Pool from `10` to recommended value above
3. Save changes

---

## Recommended Configuration

### Production Environment

```
Connection Pooling Mode: Transaction
Auth Server Allocation: Percentage-based
Auth Server Percentage: 10-15%
```

**Why 10-15%?**
- Auth operations are typically lightweight
- Most connections needed for data queries
- Provides headroom for authentication spikes
- Scales automatically with instance upgrades

### Example Calculation

| Instance | Total Connections | 10% Auth | Remaining for Data |
|----------|-------------------|----------|-------------------|
| Micro | 60 | 6 | 54 |
| Small | 90 | 9 | 81 |
| Medium | 120 | 12 | 108 |
| Large | 160 | 16 | 144 |
| XL | 240 | 24 | 216 |

---

## Benefits of This Change

### Before (Fixed)
```
❌ Fixed at 10 connections regardless of instance size
❌ Upgrade to larger instance = same Auth performance
❌ May bottleneck during authentication spikes
❌ Manual adjustment required after every instance change
```

### After (Percentage-Based)
```
✅ Scales automatically with instance size
✅ Upgrade instance = more Auth connections
✅ Better resource utilization
✅ No manual adjustment needed after upgrades
✅ Prevents Auth server bottlenecks
```

---

## Testing the Fix

### Before Testing
```bash
# Check current Auth connection usage
# Via Supabase Dashboard → Database → Connection Pooling
# Note: "Auth Server" current usage vs max
```

### After Applying Fix
```bash
# 1. Wait 2-3 minutes for change to propagate
# 2. Check Dashboard → Database → Connection Pooling
# 3. Verify "Auth Server" shows percentage mode
# 4. Confirm connection count increased proportionally
```

### Load Test (Optional)
```javascript
// Simulate 20 concurrent authentication attempts
const promises = Array(20).fill(null).map(() =>
  supabase.auth.signInWithPassword({
    email: 'test@example.com',
    password: 'testpass'
  })
);

await Promise.all(promises);
// Before: May see connection errors
// After: Should handle all requests smoothly
```

---

## Troubleshooting

### Issue: "Can't find percentage option"

**Cause:** Your Supabase plan may not support percentage-based allocation.

**Solution:** Use fixed number approach with calculated values:
```
Current Instance × 0.10 = Auth Connections

Example:
- Medium instance (120 total) → 12 Auth connections
- Set Auth Server Pool to: 12 (fixed)
```

---

### Issue: "Changes not taking effect"

**Causes:**
1. Changes need 1-2 minutes to propagate
2. Browser cache showing old values
3. Connected clients using old pool settings

**Solutions:**
1. Wait 2-3 minutes
2. Hard refresh browser (Ctrl+Shift+R)
3. Check using Supabase CLI: `supabase db pool-mode get`
4. Restart your application to use new pool settings

---

### Issue: "Auth errors after change"

**Cause:** Percentage may be too low for current load.

**Solution:**
1. Increase percentage: `10% → 15%`
2. Monitor connection usage in Dashboard
3. Adjust based on metrics

---

## Verification Checklist

After applying the fix, verify:

- [ ] Dashboard shows percentage-based mode (not fixed)
- [ ] Auth connection pool size increased (if on larger instance)
- [ ] No authentication errors in logs
- [ ] Application can handle expected Auth load
- [ ] Connection usage stays below 80% of pool size

---

## Impact on Your Application

### Zero Downtime
- ✅ This change applies without downtime
- ✅ Existing connections remain active
- ✅ New connections use updated pool settings
- ✅ No code changes required

### Expected Improvements

**Before:**
```
Auth Connections: 10 (fixed)
Under Load: May hit connection limit
After Instance Upgrade: Still only 10 connections
```

**After:**
```
Auth Connections: Dynamic (scales with instance)
Under Load: Scales automatically
After Instance Upgrade: More Auth connections available
```

---

## Alternative: Contact Supabase Support

If you're unable to change this setting via the dashboard:

1. **Open Support Ticket:**
   - Go to Supabase Dashboard
   - Click **Support** or **Help**
   - Select **Configuration Issue**

2. **Provide Details:**
   ```
   Subject: Enable Percentage-Based Auth Connection Pooling

   Message:
   Please configure my Auth server to use percentage-based connection
   allocation instead of the current fixed value of 10 connections.

   Requested Configuration:
   - Auth Pool Mode: Percentage
   - Auth Pool Percentage: 10%

   Project: byzas-chauffeur-driven
   Current Setting: Fixed (10 connections)
   ```

3. **Expected Response:** 24-48 hours for configuration change

---

## Summary

**What to do:**
1. Log into Supabase Dashboard
2. Go to Settings → Database → Connection Pooling
3. Change Auth Server from Fixed (10) to Percentage (10%)
4. Save and verify

**Why it matters:**
- Better scalability
- Improved Auth performance
- Future-proof configuration

**Time required:** 2-3 minutes

**Status:** ⚠️ **Manual action required** (cannot be automated via migration)

---

## Questions?

If you encounter any issues or have questions:

1. Check Supabase documentation: https://supabase.com/docs/guides/database/connection-pooling
2. Contact Supabase support via dashboard
3. Review connection pooling metrics in Dashboard → Database → Connection Pooling

---

**Related Documents:**
- `SECURITY_FIXES_REPORT.md` - Complete security fix documentation
- `supabase/migrations/fix_rls_security_vulnerabilities.sql` - Applied database migration
