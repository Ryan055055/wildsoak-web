# iOS & Web App Integration Guide

## ✅ Full Integration Status

**Your iOS and Web apps are fully integrated!** They share:
- ✅ **Same Supabase database** (all data synced)
- ✅ **Same user accounts** (sign in on one, works on both)
- ✅ **Same authentication** (email, Google, Apple)
- ✅ **Shared favorites, visited springs, and reviews**

## 🔄 How It Works

Both apps connect to the same Supabase project:
- **Supabase URL**: `https://ventasuugmeocsmcoiqs.supabase.co`
- **Database**: Shared PostgreSQL database
- **Authentication**: Shared auth system
- **Storage**: Shared file storage for review photos

### What's Shared:

| Feature | iOS App | Web App | Shared? |
|---------|---------|---------|---------|
| User Accounts | ✅ | ✅ | ✅ **YES** |
| Favorites | ✅ | ✅ | ✅ **YES** |
| Visited Springs | ✅ | ✅ | ✅ **YES** |
| Reviews | ✅ | ✅ | ✅ **YES** |
| User Profiles | ✅ | ✅ | ✅ **YES** |
| Hot Springs Data | ✅ | ✅ | ✅ **YES** |

## 🔐 Authentication Setup

### Current Status:
- ✅ **Email/Password**: Works on both platforms
- ⚠️ **Google OAuth**: Needs redirect URL configuration
- ⚠️ **Apple Sign In**: Needs redirect URL configuration

### Configure OAuth Redirect URLs in Supabase

1. **Go to Supabase Dashboard**:
   - Navigate to: https://supabase.com/dashboard
   - Select your project
   - Go to **Authentication** → **URL Configuration**

2. **Add Redirect URLs**:

   For **Web App**:
   ```
   http://localhost:3000/auth/callback
   https://wildsoak.app/auth/callback
   https://www.wildsoak.app/auth/callback
   ```

   For **iOS App** (already configured):
   ```
   wildsoak://auth-callback
   ```

3. **Site URL**:
   Set to your production domain:
   ```
   https://wildsoak.app
   ```

4. **Save Changes**

### OAuth Provider Configuration

#### Google OAuth:
1. Go to **Authentication** → **Providers** → **Google**
2. Ensure **Client ID** and **Client Secret** are set
3. **Redirect URLs** should include:
   - `https://wildsoak.app/auth/callback` (web)
   - `wildsoak://auth-callback` (iOS - already set)

#### Apple Sign In:
1. Go to **Authentication** → **Providers** → **Apple**
2. Ensure **Client IDs** include both:
   - `RyanSchultz.WildSoak` (iOS App ID)
   - `RyanSchultz.WildSoak.web` (Service ID for web)
3. **Redirect URLs** should include:
   - `https://wildsoak.app/auth/callback` (web)
   - `wildsoak://auth-callback` (iOS - already set)

## 🧪 Testing Cross-Platform Integration

### Test Scenario 1: Account Creation
1. **Create account on iOS app**
2. **Sign in on web app** with same credentials
3. ✅ Should see same profile, favorites, visited springs

### Test Scenario 2: Favorites Sync
1. **Sign in on iOS app**
2. **Favorite a spring on iOS**
3. **Open web app** (same account)
4. ✅ Favorite should appear in web profile

### Test Scenario 3: Reviews
1. **Write a review on web app**
2. **View spring on iOS app**
3. ✅ Review should appear on iOS

### Test Scenario 4: OAuth
1. **Sign in with Google on web**
2. **Open iOS app**
3. **Sign in with same Google account**
4. ✅ Should see same data

## 📱 Platform-Specific Features

### iOS Only:
- Native Apple Sign In button
- Face ID / Touch ID
- Keychain storage
- Deep linking (`wildsoak://`)

### Web Only:
- Browser-based OAuth
- Cookie-based sessions
- URL-based routing

### Shared:
- All user data
- All features (favorites, visited, reviews)
- All hot springs data

## 🔧 Troubleshooting

### "Redirect URL mismatch" Error

**Problem**: OAuth redirect fails

**Solution**: 
1. Check Supabase redirect URLs include your domain
2. For local development: `http://localhost:3000/auth/callback`
3. For production: `https://wildsoak.app/auth/callback`

### Account Not Syncing

**Problem**: Data doesn't appear on other platform

**Solution**:
1. Verify both apps use same Supabase URL
2. Check user is signed in on both platforms
3. Refresh data (pull to refresh on iOS, reload on web)

### OAuth Not Working on Web

**Problem**: Google/Apple sign in fails on web

**Solution**:
1. Verify redirect URL is configured in Supabase
2. Check OAuth provider is enabled in Supabase
3. Ensure site URL is set correctly
4. Check browser console for errors

## 🚀 Deployment Checklist

Before deploying web app to production:

- [ ] Add production redirect URL to Supabase
- [ ] Update site URL in Supabase
- [ ] Test OAuth on production domain
- [ ] Verify iOS deep linking still works
- [ ] Test account creation on both platforms
- [ ] Verify data syncs between platforms

## 📊 Data Flow

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│   iOS App   │────────▶│   Supabase   │◀────────│  Web App    │
│             │         │   Database   │         │             │
│  Keychain   │         │              │         │  Cookies    │
│  Storage    │         │  PostgreSQL  │         │  Storage    │
└─────────────┘         └──────────────┘         └─────────────┘
      │                          │                        │
      │                          │                        │
      └──────────────────────────┴────────────────────────┘
                    Shared User Data
              (Favorites, Visited, Reviews)
```

## ✅ Summary

**Everything is already integrated!** Both apps:
- Use the same Supabase project
- Share the same database
- Use the same authentication system
- Sync all user data automatically

You just need to:
1. Configure OAuth redirect URLs in Supabase (for web)
2. Deploy web app to production
3. Test cross-platform sign in

That's it! Your users can sign in on either platform and see their data everywhere. 🎉

