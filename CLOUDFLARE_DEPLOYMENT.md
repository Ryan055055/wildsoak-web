# Deploy to Cloudflare Pages

This guide will walk you through deploying your WildSoak web app to Cloudflare Pages.

## Prerequisites

1. **Cloudflare account** (free tier works)
2. **GitHub repository** with your code
3. **Domain configured** in Cloudflare (wildsoak.app)

## Method 1: Direct Upload (Quick Start)

### Step 1: Build Your App Locally

```bash
cd wildsoak-web
npm install
npm run build
```

### Step 2: Deploy via Cloudflare Dashboard

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Navigate to **Pages** → **Create a project**
3. Select **Upload assets**
4. Upload the `.next` folder (or entire project)
5. Configure:
   - **Project name**: `wildsoak-web`
   - **Production branch**: `main`
6. Add environment variables (see below)
7. Click **Save and Deploy**

**Note**: This method requires manual rebuilds. For automatic deployments, use Method 2.

## Method 2: Git Integration (Recommended)

### Step 1: Push Code to GitHub

```bash
cd wildsoak-web
git init  # if not already a git repo
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/wildsoak-web.git
git push -u origin main
```

### Step 2: Connect to Cloudflare Pages

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Navigate to **Pages** → **Create a project**
3. Select **Connect to Git**
4. Authorize Cloudflare to access your GitHub
5. Select your repository: `wildsoak-web`
6. Click **Begin setup**

### Step 3: Configure Build Settings

**Build configuration**:
- **Framework preset**: `Next.js`
- **Build command**: `npm run build`
- **Build output directory**: `.next`
- **Root directory**: `/` (or `wildsoak-web` if in monorepo)

**Environment variables** (add these):
```
NEXT_PUBLIC_SUPABASE_URL=https://ventasuugmeocsmcoiqs.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZlbnRhc3V1Z21lb2NzbWNvaXFzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI1MzE4MTUsImV4cCI6MjA3ODEwNzgxNX0.TMclJa5UJ_LX9v5N5WwrxqyEB53ZnlRgLmHNotqGyCg
NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token_here
```

### Step 4: Deploy

1. Click **Save and Deploy**
2. Cloudflare will build and deploy your app
3. You'll get a URL like: `wildsoak-web.pages.dev`

## Method 3: Using Wrangler CLI (Advanced)

### Step 1: Install Wrangler

```bash
npm install -g wrangler
wrangler login
```

### Step 2: Create wrangler.toml

Create `wrangler.toml` in the `wildsoak-web` directory:

```toml
name = "wildsoak-web"
compatibility_date = "2024-01-01"

[env.production]
routes = [
  { pattern = "wildsoak.app", zone_name = "wildsoak.app" }
]
```

### Step 3: Deploy

```bash
cd wildsoak-web
npm run build
wrangler pages deploy .next
```

## Connect Custom Domain (wildsoak.app)

### Step 1: Add Domain in Cloudflare Pages

1. Go to your project in Cloudflare Pages
2. Navigate to **Custom domains**
3. Click **Set up a custom domain**
4. Enter: `wildsoak.app`
5. Cloudflare will automatically configure DNS

### Step 2: Verify DNS

Cloudflare will automatically:
- Create CNAME record pointing to your Pages project
- Provision SSL certificate
- Enable HTTPS

### Step 3: Wait for Propagation

- Usually takes 5-15 minutes
- Check with: `dig wildsoak.app` or [whatsmydns.net](https://www.whatsmydns.net)

## Environment Variables

Add these in Cloudflare Pages → Settings → Environment variables:

### Production:
```
NEXT_PUBLIC_SUPABASE_URL=https://ventasuugmeocsmcoiqs.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZlbnRhc3V1Z21lb2NzbWNvaXFzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI1MzE4MTUsImV4cCI6MjA3ODEwNzgxNX0.TMclJa5UJ_LX9v5N5WwrxqyEB53ZnlRgLmHNotqGyCg
NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token_here
```

### Preview (optional):
Same as production, or use test values.

## Update Supabase Redirect URLs

After deployment, update Supabase:

1. Go to **Supabase Dashboard** → **Authentication** → **URL Configuration**
2. Add redirect URL:
   ```
   https://wildsoak.app/auth/callback
   ```
3. Update Site URL:
   ```
   https://wildsoak.app
   ```

## Troubleshooting

### Build Fails

**Error**: "Module not found" or build errors

**Solution**:
- Ensure `package.json` has all dependencies
- Check Node.js version (Cloudflare uses Node 18+)
- Try building locally first: `npm run build`

### Environment Variables Not Working

**Error**: Variables undefined at runtime

**Solution**:
- Ensure variables start with `NEXT_PUBLIC_` for client-side access
- Rebuild after adding variables
- Check variable names match exactly

### OAuth Redirect Not Working

**Error**: "redirect_uri_mismatch"

**Solution**:
- Add `https://wildsoak.app/auth/callback` to Supabase redirect URLs
- Ensure Site URL is set to `https://wildsoak.app`
- Clear browser cache and try again

### Domain Not Resolving

**Error**: Domain shows Cloudflare error page

**Solution**:
- Verify DNS is pointing to Cloudflare
- Check domain is added in Cloudflare Pages
- Wait for DNS propagation (up to 48 hours, usually faster)

## Post-Deployment Checklist

- [ ] App loads at `https://wildsoak.app`
- [ ] All pages work correctly
- [ ] Authentication works (email/password)
- [ ] OAuth works (Google, Apple)
- [ ] Map displays correctly
- [ ] Images load from Supabase
- [ ] Mobile responsive
- [ ] SSL certificate active (HTTPS)
- [ ] Supabase redirect URLs updated

## Automatic Deployments

With Git integration:
- Every push to `main` branch → Production deployment
- Every pull request → Preview deployment
- Build logs available in Cloudflare dashboard

## Performance

Cloudflare Pages automatically provides:
- ✅ Global CDN
- ✅ SSL/HTTPS
- ✅ DDoS protection
- ✅ Fast edge network
- ✅ Automatic caching

## Cost

**Free Tier Includes**:
- Unlimited requests
- 500 builds per month
- Unlimited bandwidth
- Custom domains
- SSL certificates

**Paid Plans** (if needed):
- More builds
- Advanced analytics
- Priority support

## Next Steps

1. **Monitor**: Check Cloudflare Analytics for traffic
2. **Optimize**: Review build times and optimize if needed
3. **Backup**: Ensure code is in Git repository
4. **Test**: Test all features on production domain
5. **Update**: Keep dependencies updated

## Support

- Cloudflare Docs: https://developers.cloudflare.com/pages
- Cloudflare Community: https://community.cloudflare.com
- Status Page: https://www.cloudflarestatus.com

