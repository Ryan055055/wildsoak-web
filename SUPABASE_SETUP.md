# Supabase Configuration for Cross-Platform Integration

## Quick Setup Checklist

Follow these steps to ensure both iOS and Web apps work together seamlessly.

## 1. Authentication → URL Configuration

**Location**: Supabase Dashboard → Authentication → URL Configuration

### Site URL
```
https://wildsoak.app
```

### Redirect URLs (add all of these):
```
http://localhost:3000/auth/callback
https://wildsoak.app/auth/callback
https://www.wildsoak.app/auth/callback
wildsoak://auth-callback
```

**Why**: 
- `localhost:3000` - For local web development
- `wildsoak.app` - For production web app
- `wildsoak://` - For iOS app deep linking

## 2. Google OAuth Provider

**Location**: Authentication → Providers → Google

### Required Settings:
- ✅ **Enabled**: ON
- **Client ID**: Your Google OAuth Client ID
- **Client Secret**: Your Google OAuth Client Secret

### Redirect URLs in Google Cloud Console:
Make sure these are added in your Google OAuth credentials:
```
https://ventasuugmeocsmcoiqs.supabase.co/auth/v1/callback
```

**Note**: Supabase handles the redirect to your app automatically based on the redirect URLs configured in step 1.

## 3. Apple Sign In Provider

**Location**: Authentication → Providers → Apple

### Required Settings:
- ✅ **Enabled**: ON
- **Client IDs**: 
  ```
  RyanSchultz.WildSoak, RyanSchultz.WildSoak.web
  ```
  (comma-separated)

- **Secret Key**: Your Apple OAuth client secret (JWT)

### Redirect URLs:
Same as configured in step 1. Supabase will handle the redirect.

## 4. Verify Configuration

### Test Checklist:
- [ ] Email/password sign up works on web
- [ ] Email/password sign in works on iOS
- [ ] Same account works on both platforms
- [ ] Google OAuth works on web
- [ ] Google OAuth works on iOS
- [ ] Apple Sign In works on iOS
- [ ] Apple Sign In works on web
- [ ] Favorites sync between platforms
- [ ] Visited springs sync between platforms
- [ ] Reviews appear on both platforms

## 5. Production Deployment

When deploying to production:

1. **Update Site URL** to production domain
2. **Add production redirect URL** (`https://wildsoak.app/auth/callback`)
3. **Test OAuth** on production domain
4. **Verify iOS deep linking** still works

## Troubleshooting

### "redirect_uri_mismatch" Error

**Cause**: Redirect URL not configured in Supabase

**Fix**: Add the exact URL to Supabase → Authentication → URL Configuration

### OAuth Works on iOS but Not Web

**Cause**: Web redirect URL not configured

**Fix**: Add `https://wildsoak.app/auth/callback` to redirect URLs

### "Invalid client" Error

**Cause**: OAuth provider not properly configured

**Fix**: 
- Verify Client ID and Secret are correct
- Check provider is enabled
- Ensure redirect URLs match in both Supabase and OAuth provider console

## Current Configuration Status

✅ **Database**: Shared (same Supabase project)
✅ **Authentication**: Shared (same auth system)
✅ **Email/Password**: Working on both platforms
⚠️ **OAuth Redirect URLs**: Need to be configured (see above)

Once redirect URLs are configured, everything will work seamlessly! 🚀

