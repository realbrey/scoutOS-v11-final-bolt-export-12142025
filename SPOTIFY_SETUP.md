# Spotify API Setup Guide

The Scout Link Scanner uses Spotify's Web API to fetch real track data. Follow these steps to set up your credentials:

## 1. Create a Spotify Developer Account

1. Go to [Spotify for Developers](https://developer.spotify.com/dashboard)
2. Log in with your Spotify account (create one if needed)
3. Accept the Terms of Service

## 2. Create a New App

1. Click "Create App" in the dashboard
2. Fill in the app details:
   - **App Name**: ScoutOS Music Rights Platform (or any name)
   - **App Description**: Music catalog analysis and rights tracking
   - **Redirect URI**: Leave blank (not needed for Client Credentials flow)
   - **API/SDKs**: Check "Web API"
3. Click "Save"

## 3. Get Your Credentials

1. In your app dashboard, click "Settings"
2. You'll see:
   - **Client ID**: Copy this value
   - **Client Secret**: Click "View client secret" and copy this value

## 4. Add Credentials to Your Environment

### For Local Development:

The app runs in **Simulation Mode** during local development to avoid CORS issues. This provides a fully functional demo without requiring API credentials.

If you want to test the real API locally, you can:
1. Edit your `.env` file and add:
   ```
   SPOTIFY_CLIENT_ID=your_client_id_here
   SPOTIFY_CLIENT_SECRET=your_client_secret_here
   ```
2. Use a tool like `netlify dev` to run the serverless functions locally

**Note:** In development mode (localhost), the app automatically uses simulated data with a clear indicator badge.

### For Netlify Deployment:

1. Go to your Netlify site dashboard
2. Navigate to **Site settings** > **Environment variables**
3. Add two new variables:
   - `SPOTIFY_CLIENT_ID` with your Client ID
   - `SPOTIFY_CLIENT_SECRET` with your Client Secret
4. Redeploy your site

## 5. Test the Integration

1. Go to the Market Scanner tab
2. Paste a Spotify track URL (e.g., `https://open.spotify.com/track/75FEaRjZTKLhTrFGsfMUXR`)
3. Click "Analyze Asset"
4. The app will fetch real data from Spotify

## Fallback Behavior

If Spotify credentials are not configured, the app automatically falls back to demo/simulated data. This ensures the interface remains functional for demonstration purposes without requiring API access.

## Rate Limits

Spotify's free tier includes:
- Client Credentials flow (what we use)
- Rate limit: Varies, but generally sufficient for development and moderate use
- No user authentication required

For production use with high traffic, consider monitoring your API usage in the Spotify dashboard.
