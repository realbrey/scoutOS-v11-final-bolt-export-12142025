# Netlify Deployment Setup

## App Now Works Without Environment Variables

The app has been updated to work in "demo mode" even without environment variables configured. The site will load and display the UI properly, but database features will be disabled until you configure Supabase.

## 1. Set Environment Variables (For Full Functionality)

To enable database features, add these environment variables in your Netlify dashboard:

1. Go to **Site Settings** > **Environment Variables**
2. Add the following variables:

```
VITE_SUPABASE_URL=https://tatrnpysqzpazvtvitjw.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRhdHJucHlzcXpwYXp2dHZpdGp3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU2NDQyOTYsImV4cCI6MjA4MTIyMDI5Nn0._K_LFJ-3EaBp5xIdPjl_mxduTC3mVc86njE5S22ljBI
```

3. For Spotify integration (optional):
```
SPOTIFY_CLIENT_ID=71796d01099048ce98c40367dcba5ba6
SPOTIFY_CLIENT_SECRET=08dffb17e9ed4f42b13f89c68d7d9679
```

## 2. Trigger a Redeploy

After adding the environment variables:
1. Go to **Deploys**
2. Click **Trigger deploy** > **Clear cache and deploy site**

## 3. Check Build Logs

If the site still doesn't load:
1. Go to **Deploys** and click on the latest deploy
2. Check the build logs for any errors
3. Look for JavaScript errors in the browser console (F12)

## Build Configuration

Your `netlify.toml` is already configured correctly:
- Build command: `npm run build`
- Publish directory: `dist`
- Functions directory: `netlify/functions`
- SPA redirects are enabled

## What Works Without Environment Variables

When environment variables are not configured:
- The app UI loads successfully
- All components render properly
- The app runs in "demo mode"
- You'll see a console warning about missing Supabase configuration

## What Requires Environment Variables

Database features that need Supabase configured:
- Saving assets to the catalog
- Managing the deal pipeline
- Saving private buyer information
- Persistent data storage

## Troubleshooting

### "Failed to fetch" Error for Spotify Function

If you see "Failed to fetch" when trying to analyze Spotify links:

1. **Verify Functions Are Deployed:**
   - Go to **Functions** tab in Netlify dashboard
   - Check if `spotify-lookup` function is listed
   - If not, redeploy the site

2. **Check Function Logs:**
   - Click on the `spotify-lookup` function
   - View the logs to see any errors
   - Common issues: missing dependencies, wrong directory path

3. **Verify netlify.toml Configuration:**
   - Ensure `netlify.toml` in project root has:
   ```toml
   [functions]
     directory = "netlify/functions"
   ```

4. **Manual Function Test:**
   - In Netlify dashboard, go to **Functions**
   - Click on `spotify-lookup`
   - Test with: `?url=https://open.spotify.com/track/5HCyWlXZPP0y6Gqq8TgA20`

5. **See FUNCTION_TEST.md** for detailed testing instructions

### General Troubleshooting

If you see errors in the browser console:
- Check if environment variables are set correctly
- Verify the Supabase URL and key are valid
- Check that the Netlify Functions are deployed properly
- Open browser console (F12) to see detailed error messages
- Try clearing cache and hard reload (Ctrl+Shift+R or Cmd+Shift+R)
