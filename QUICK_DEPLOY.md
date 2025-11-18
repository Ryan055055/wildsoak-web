# Quick Deploy to Cloudflare Pages

## Fastest Method (5 minutes)

### Step 1: Push to GitHub

```bash
cd wildsoak-web
git init  # if not already
git add .
git commit -m "Ready for deployment"
git remote add origin https://github.com/yourusername/wildsoak-web.git
git push -u origin main
```

### Step 2: Deploy on Cloudflare

1. Go to: https://dash.cloudflare.com
2. Click **Pages** → **Create a project**
3. Click **Connect to Git**
4. Select your GitHub repository
5. Click **Begin setup**

### Step 3: Configure

**Build settings**:
- Framework: `Next.js` (auto-detected)
- Build command: `npm run build`
- Build output: `.next`
- Root directory: `/` (or leave blank)

**Environment variables** (click "Add variable" for each):
```
NEXT_PUBLIC_SUPABASE_URL = https://ventasuugmeocsmcoiqs.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZlbnRhc3V1Z21lb2NzbWNvaXFzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI1MzE4MTUsImV4cCI6MjA3ODEwNzgxNX0.TMclJa5UJ_LX9v5N5WwrxqyEB53ZnlRgLmHNotqGyCg
NEXT_PUBLIC_MAPBOX_TOKEN = your_mapbox_token_here
```

### Step 4: Deploy

Click **Save and Deploy**

You'll get a URL like: `wildsoak-web-xyz.pages.dev`

### Step 5: Connect Domain

1. In your project, go to **Custom domains**
2. Click **Set up a custom domain**
3. Enter: `wildsoak.app`
4. Cloudflare will auto-configure DNS and SSL

### Step 6: Update Supabase

1. Go to Supabase Dashboard → Authentication → URL Configuration
2. Add redirect URL: `https://wildsoak.app/auth/callback`
3. Update Site URL: `https://wildsoak.app`

## Done! 🎉

Your app is now live at `https://wildsoak.app`

Every push to `main` will automatically deploy!

