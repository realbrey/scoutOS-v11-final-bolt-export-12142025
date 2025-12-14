exports.handler = async (event) => {
  console.log('--- FUNCTION HIT: Processing request ---');
  console.log('Event method:', event.httpMethod);
  console.log('Query params:', event.queryStringParameters);

  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Content-Type': 'application/json',
  };

  if (event.httpMethod === 'OPTIONS') {
    console.log('Handling OPTIONS preflight request');
    return { statusCode: 200, headers, body: '' };
  }

  try {
    const spotifyUrl = event.queryStringParameters?.url;
    console.log('Spotify URL received:', spotifyUrl);

    if (!spotifyUrl) {
      console.error('Missing Spotify URL parameter');
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Missing Spotify URL parameter' }),
      };
    }

    const trackIdMatch = spotifyUrl.match(/track\/([a-zA-Z0-9]+)/);
    if (!trackIdMatch) {
      console.error('Invalid Spotify URL format:', spotifyUrl);
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Invalid Spotify URL format' }),
      };
    }

    const trackId = trackIdMatch[1];
    console.log('Extracted track ID:', trackId);

    const clientId = process.env.SPOTIFY_CLIENT_ID;
    const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

    if (!clientId || !clientSecret) {
      console.error('Spotify API credentials not configured');
      return {
        statusCode: 503,
        headers,
        body: JSON.stringify({
          error: 'Spotify API credentials not configured',
          fallbackToSimulation: true
        }),
      };
    }

    console.log('Requesting Spotify access token...');

    const tokenResponse = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': 'Basic ' + Buffer.from(clientId + ':' + clientSecret).toString('base64'),
      },
      body: 'grant_type=client_credentials',
    });

    console.log('Spotify token response status:', tokenResponse.status);

    if (!tokenResponse.ok) {
      const errorText = await tokenResponse.text();
      console.error('Failed to get Spotify access token:', errorText);
      throw new Error('Failed to get Spotify access token');
    }

    const tokenData = await tokenResponse.json();
    const accessToken = tokenData.access_token;
    console.log('Successfully obtained access token');

    console.log('Fetching track data from Spotify API...');
    const trackResponse = await fetch(`https://api.spotify.com/v1/tracks/${trackId}`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });

    console.log('Spotify track API response status:', trackResponse.status);

    if (!trackResponse.ok) {
      const errorText = await trackResponse.text();
      console.error('Failed to fetch track data:', errorText);
      throw new Error('Failed to fetch track data from Spotify');
    }

    const trackData = await trackResponse.json();
    console.log('Successfully fetched track data:', trackData.name);

    console.log('Fetching audio features...');
    const audioFeaturesResponse = await fetch(`https://api.spotify.com/v1/audio-features/${trackId}`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });

    console.log('Audio features response status:', audioFeaturesResponse.status);

    let audioFeatures = null;
    if (audioFeaturesResponse.ok) {
      audioFeatures = await audioFeaturesResponse.json();
      console.log('Successfully fetched audio features');
    } else {
      console.log('Audio features not available for this track');
    }

    const result = {
      id: trackData.id,
      name: trackData.name,
      artists: trackData.artists.map(artist => ({
        id: artist.id,
        name: artist.name,
      })),
      album: {
        name: trackData.album.name,
        releaseDate: trackData.album.release_date,
        images: trackData.album.images,
      },
      popularity: trackData.popularity,
      duration_ms: trackData.duration_ms,
      explicit: trackData.explicit,
      isrc: trackData.external_ids?.isrc,
      previewUrl: trackData.preview_url,
      audioFeatures: audioFeatures ? {
        tempo: audioFeatures.tempo,
        key: audioFeatures.key,
        mode: audioFeatures.mode,
        energy: audioFeatures.energy,
        danceability: audioFeatures.danceability,
        valence: audioFeatures.valence,
      } : null,
    };

    console.log('Successfully processed request, returning data');
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(result),
    };

  } catch (error) {
    console.error('Spotify lookup error:', error.message);
    console.error('Full error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: error.message,
        fallbackToSimulation: true
      }),
    };
  }
};
