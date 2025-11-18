# Cloudflare Pages Configuration

This directory contains Cloudflare-specific configuration files if needed.

## Build Settings

When deploying to Cloudflare Pages, use these settings:

- **Framework**: Next.js
- **Build command**: `npm run build`
- **Build output directory**: `.next`
- **Node version**: 18.x or higher

## Environment Variables

Set these in Cloudflare Pages dashboard:

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
NEXT_PUBLIC_MAPBOX_TOKEN
```

## Notes

- Cloudflare Pages supports Next.js out of the box
- No special adapter needed for basic Next.js apps
- Custom domains are automatically configured
- SSL certificates are automatically provisioned

