# WildSoak Web App

A fully functional web version of the WildSoak iOS app, built with Next.js, TypeScript, and Supabase.

## Features

- 🏠 **Home Page**: Discover nearby springs, top springs, and recent reviews
- 🗺️ **Interactive Map**: Browse all hot springs on an interactive map
- 🔍 **Spring Details**: View detailed information, reviews, and photos
- ❤️ **Favorites & Visited**: Save your favorite springs and track visits
- 👤 **User Profiles**: Manage your profile, view your activity
- ✍️ **Reviews**: Write and read reviews for hot springs
- 🔐 **Authentication**: Sign in with email/password

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account (already configured)
- Mapbox account (for map functionality)

### Installation

1. **Install dependencies:**
   ```bash
   cd wildsoak-web
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Then edit `.env.local` and add your Mapbox token:
   ```
   NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token_here
   ```
   
   Get your Mapbox token from: https://account.mapbox.com/

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
wildsoak-web/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page
│   ├── map/               # Map page
│   ├── profile/           # Profile page
│   ├── auth/              # Authentication page
│   └── springs/[id]/      # Spring detail pages
├── components/             # React components
│   ├── Navbar.tsx
│   ├── SpringCard.tsx
│   └── ReviewCard.tsx
├── contexts/              # React contexts
│   └── AuthContext.tsx
├── lib/                   # Utilities and API
│   ├── supabase.ts
│   └── api.ts
├── types/                 # TypeScript types
│   └── index.ts
└── public/               # Static assets
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## Environment Variables

Required environment variables:

- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anonymous key
- `NEXT_PUBLIC_MAPBOX_TOKEN`: Your Mapbox access token

## Features in Detail

### Home Page
- Personalized welcome message for logged-in users
- Springs near you (based on geolocation)
- Top springs by temperature
- Recent reviews

### Map Page
- Interactive map with all hot springs
- Color-coded markers by temperature
- Click markers to see spring details
- Navigate to full spring detail page

### Spring Detail Page
- Hero image with spring name and temperature
- Full description and details
- Favorite and visited buttons
- Write review button
- All reviews with ratings

### Profile Page
- Edit display name and bio
- View favorites, visited springs, and reviews
- Statistics dashboard

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Supabase
- **Maps**: Mapbox GL JS
- **State Management**: React Query
- **Notifications**: React Hot Toast

## Next Steps

1. Add OAuth providers (Google, Apple)
2. Implement review creation/editing
3. Add photo uploads for reviews
4. Add search functionality
5. Add filters (temperature, state, etc.)
6. Add offline support with service workers

## Support

For issues or questions, please refer to the main WildSoak repository.

