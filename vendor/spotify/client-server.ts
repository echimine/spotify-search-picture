import { SpotifyApiRepository } from '@/src/features/spotify/infrastructure/repositories/SpotifyApiRepository';

export const getSpotifyServerClient = () => {
  const clientId = process.env.CLIENT_ID;
  const clientSecret = process.env.CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error(
      'Missing Spotify Client credentials in environment variables.'
    );
  }

  return new SpotifyApiRepository(clientId, clientSecret);
};
