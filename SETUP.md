# WildSoak Web App - Setup Guide

Follow these steps to get your web app up and running.

## Step 1: Install Dependencies

```bash
cd wildsoak-web
npm install
```

## Step 2: Set Up Environment Variables

Create a `.env.local` file in the `wildsoak-web` directory:

```bash
cp .env.local.example .env.local
```

The file should contain:

```env
NEXT_PUBLIC_SUPABASE_URL=https://ventasuugmeocsmcoiqs.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZlbnRhc3V1Z21lb2NzbWNvaXFzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI1MzE4MTUsImV4cCI6MjA3ODEwNzgxNX0.TMclJa5UJ_LX9v5N5WwrxqyEB53ZnlRgLmHNotqGyCg
NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token_here
```

### Getting a Mapbox Token

1. Go to [https://account.mapbox.com/](https://account.mapbox.com/)
2. Sign up for a free account (or sign in)
3. Navigate to your account page
4. Copy your "Default public token"
5. Paste it into `.env.local` as `NEXT_PUBLIC_MAPBOX_TOKEN`

**Note**: The free tier includes 50,000 map loads per month, which should be plenty for development and moderate traffic.

## Step 3: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 4: Test the App

1. **Home Page**: Should show nearby springs, top springs, and recent reviews
2. **Map Page**: Should display an interactive map with all hot springs
3. **Sign In**: Create an account or sign in
4. **Profile**: View and edit your profile
5. **Spring Details**: Click any spring to see details, reviews, and actions

## Step 5: Deploy to Production

### Option 1: Vercel (Recommended - Easiest)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_MAPBOX_TOKEN`
6. Click "Deploy"

Vercel will automatically:
- Build your app
- Deploy it to a URL (e.g., `wildsoak-web.vercel.app`)
- Set up automatic deployments on every push

### Option 2: Custom Domain (wildsoak.app)

After deploying to Vercel:

1. Go to your project settings in Vercel
2. Click "Domains"
3. Add `wildsoak.app` and `www.wildsoak.app`
4. Follow Vercel's DNS configuration instructions
5. Update your domain's DNS records as instructed

### Option 3: Other Platforms

The app can be deployed to:
- **Netlify**: Similar to Vercel, supports Next.js
- **AWS Amplify**: Full AWS integration
- **Railway**: Simple deployment with good free tier
- **DigitalOcean App Platform**: Good for scaling

## Troubleshooting

### Map not showing?

- Check that `NEXT_PUBLIC_MAPBOX_TOKEN` is set in `.env.local`
- Restart the dev server after adding the token
- Check browser console for errors

### Authentication not working?

- Verify Supabase credentials are correct
- Check that RLS policies allow public read access where needed
- Check browser console for errors

### Images not loading?

- Verify Supabase storage bucket is configured
- Check that `review-photos` bucket exists and has public access
- Check image URLs in browser network tab

### Build errors?

- Make sure all dependencies are installed: `npm install`
- Check Node.js version (should be 18+)
- Clear `.next` folder and rebuild: `rm -rf .next && npm run build`

## Next Steps

1. **Add OAuth**: Implement Google and Apple sign-in
2. **Review Creation**: Build the review creation/editing page
3. **Photo Uploads**: Add image upload functionality
4. **Search**: Implement search and filtering
5. **Performance**: Add image optimization, caching, etc.

## Support

If you encounter issues, check:
- Browser console for errors
- Terminal output for build errors
- Supabase dashboard for database issues
- Network tab for API errors

