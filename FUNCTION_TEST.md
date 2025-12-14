# Testing Netlify Functions

## Test Spotify Lookup Function

After deployment, test your Spotify lookup function:

### Method 1: Direct URL Test

Open this URL in your browser (replace `YOUR-SITE-URL` with your actual Netlify URL):

```
https://YOUR-SITE-URL/.netlify/functions/spotify-lookup?url=https://open.spotify.com/track/5HCyWlXZPP0y6Gqq8TgA20
```

### Method 2: Using curl

```bash
curl "https://YOUR-SITE-URL/.netlify/functions/spotify-lookup?url=https://open.spotify.com/track/5HCyWlXZPP0y6Gqq8TgA20"
```

### Expected Results

**If Spotify credentials are NOT configured:**
```json
{
  "error": "Spotify API credentials not configured",
  "fallbackToSimulation": true
}
```
Status: 503

**If Spotify credentials ARE configured:**
```json
{
  "id": "5HCyWlXZPP0y6Gqq8TgA20",
  "name": "Song Name",
  "artists": [...],
  "album": {...},
  "popularity": 75,
  ...
}
```
Status: 200

## Troubleshooting Function Deployment

### Check Function Exists in Netlify Dashboard

1. Go to your site in Netlify
2. Click **Functions** tab
3. Look for `spotify-lookup`

### If Function Is Missing

1. Check `netlify.toml` has correct configuration:
   ```toml
   [functions]
     directory = "netlify/functions"
   ```

2. Verify function file exists at:
   ```
   netlify/functions/spotify-lookup.js
   ```

3. Redeploy with:
   - **Deploys** > **Trigger deploy** > **Clear cache and deploy site**

### Check Function Logs

1. In Netlify dashboard, go to **Functions**
2. Click on `spotify-lookup`
3. View **Function log** for errors

### Common Issues

**Issue:** Function not found (404)
- Solution: Verify `netlify.toml` configuration and redeploy

**Issue:** Function timeout
- Solution: Check Spotify API credentials are valid

**Issue:** CORS errors
- Solution: Function already includes CORS headers, but verify OPTIONS method returns 200

**Issue:** "Failed to fetch" in browser
- Solution: Check browser console for exact error, verify function URL is correct
