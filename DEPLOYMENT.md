# Deployment Guide for wildsoak.app

This guide will walk you through deploying your WildSoak web app to production.

## Quick Start: Deploy to Vercel

### Step 1: Prepare Your Code

1. Make sure all your code is committed to Git:
   ```bash
   cd wildsoak-web
   git init  # if not already a git repo
   git add .
   git commit -m "Initial web app setup"
   ```

2. Push to GitHub:
   - Create a new repository on GitHub
   - Push your code:
     ```bash
     git remote add origin https://github.com/yourusername/wildsoak-web.git
     git push -u origin main
     ```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure the project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `wildsoak-web` (if repo is in monorepo)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)

5. Add Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL`: `https://ventasuugmeocsmcoiqs.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anon key
   - `NEXT_PUBLIC_MAPBOX_TOKEN`: Your Mapbox token

6. Click "Deploy"

Vercel will automatically:
- Build your app
- Deploy it to a URL like `wildsoak-web-xyz.vercel.app`
- Set up automatic deployments on every push to main

### Step 3: Connect Custom Domain (wildsoak.app)

1. In Vercel dashboard, go to your project → Settings → Domains
2. Add `wildsoak.app`
3. Add `www.wildsoak.app` (optional, but recommended)
4. Vercel will show you DNS records to add

5. Update your domain's DNS (wherever you manage wildsoak.app):
   - Add the A record or CNAME record that Vercel provides
   - Wait for DNS propagation (can take up to 48 hours, usually much faster)

6. Vercel will automatically provision SSL certificates

## Alternative: Deploy to Other Platforms

### Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. "Add new site" → "Import from Git"
4. Select repository
5. Build settings:
   - Build command: `cd wildsoak-web && npm run build`
   - Publish directory: `wildsoak-web/.next`
6. Add environment variables
7. Deploy

### AWS Amplify

1. Push code to GitHub
2. Go to AWS Amplify Console
3. "New app" → "Host web app"
4. Connect repository
5. Configure build settings
6. Add environment variables
7. Deploy

### Railway

1. Push code to GitHub
2. Go to [railway.app](https://railway.app)
3. "New Project" → "Deploy from GitHub"
4. Select repository
5. Add environment variables
6. Deploy

## Post-Deployment Checklist

- [ ] Test all pages load correctly
- [ ] Test authentication (sign up, sign in, sign out)
- [ ] Test map functionality
- [ ] Test spring detail pages
- [ ] Test favorites and visited functionality
- [ ] Test profile page
- [ ] Verify images load correctly
- [ ] Check mobile responsiveness
- [ ] Test on different browsers
- [ ] Set up error monitoring (Sentry, etc.)
- [ ] Set up analytics (Google Analytics, Plausible, etc.)

## Performance Optimization

After deployment, consider:

1. **Image Optimization**: Next.js automatically optimizes images, but verify
2. **Caching**: Set up proper cache headers
3. **CDN**: Vercel/Netlify provide CDN automatically
4. **Database Indexing**: Ensure Supabase has proper indexes
5. **Monitoring**: Set up uptime monitoring

## SSL/HTTPS

All modern platforms (Vercel, Netlify, etc.) automatically provide SSL certificates. No additional setup needed.

## Custom Domain Setup Details

### If using Vercel:

1. **Apex Domain (wildsoak.app)**:
   - Add A record pointing to Vercel's IP (shown in dashboard)
   - Or use ALIAS/CNAME flattening if your DNS provider supports it

2. **WWW Subdomain (www.wildsoak.app)**:
   - Add CNAME record pointing to `cname.vercel-dns.com`

### DNS Propagation

- Can take 5 minutes to 48 hours
- Usually completes within 1-2 hours
- Use [whatsmydns.net](https://www.whatsmydns.net) to check propagation

## Troubleshooting Deployment

### Build Fails

- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Check for TypeScript errors: `npm run build` locally

### Environment Variables Not Working

- Make sure they start with `NEXT_PUBLIC_` for client-side access
- Restart deployment after adding variables
- Check they're set in production environment

### Map Not Showing

- Verify `NEXT_PUBLIC_MAPBOX_TOKEN` is set
- Check Mapbox token is valid and has proper permissions
- Check browser console for errors

### Images Not Loading

- Verify Supabase storage bucket permissions
- Check CORS settings in Supabase
- Verify image URLs are correct

## Continuous Deployment

Once set up, every push to your main branch will automatically:
1. Trigger a new build
2. Run tests (if configured)
3. Deploy to production
4. Update your domain

## Rollback

If something goes wrong:
- Vercel: Go to Deployments → Select previous deployment → "Promote to Production"
- Netlify: Go to Deploys → Select previous deploy → "Publish deploy"

## Support

For deployment issues:
- Check platform-specific documentation
- Review build logs
- Check browser console for runtime errors
- Verify environment variables are set correctly

