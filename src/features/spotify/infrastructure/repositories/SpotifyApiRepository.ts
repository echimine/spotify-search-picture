import { Artist } from '../../domain/entities/Artist';
import { SpotifyToken } from '../../domain/entities/SpotifyToken';
import { Track } from '../../domain/entities/Track';
import { SpotifyRepository } from '../../domain/repositories/SpotifyRepository';

export class SpotifyApiRepository implements SpotifyRepository {
  private clientId: string;
  private clientSecret: string;
  private tokenUrl = 'https://accounts.spotify.com/api/token';

  constructor(clientId: string, clientSecret: string) {
    this.clientId = clientId;
    this.clientSecret = clientSecret;
  }

  async getAuthToken(): Promise<SpotifyToken> {
    const response = await fetch(this.tokenUrl, {
      method: 'POST',
      headers: {
        Authorization:
          'Basic ' +
          Buffer.from(this.clientId + ':' + this.clientSecret).toString(
            'base64'
          ),
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: 'grant_type=client_credentials',
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch Spotify token: ${response.statusText}`);
    }

    const data = await response.json();
    return data as SpotifyToken;
  }

  async search(query: string): Promise<Track[]> {
    const token = await this.getAuthToken();
    const searchUrl = `https://api.spotify.com/v1/search?q=${encodeURIComponent(
      query
    )}&type=track`;

    const response = await fetch(searchUrl, {
      headers: {
        Authorization: `Bearer ${token.access_token}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to search tracks: ${response.statusText}`);
    }

    const data = await response.json();
    // console.log(data.tracks.items);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return data.tracks.items.map((item: any) => ({
      id: item.id,
      name: item.name,
      artist: item.artists[0]?.name || 'Unknown Artist',
      imageUrl: item.album.images[0]?.url,
    }));
  }

  async getArtist(artistId: string): Promise<Artist> {
    const token = await this.getAuthToken();
    const searchUrl = `https://api.spotify.com/v1/artists/${artistId}`;

    const response = await fetch(searchUrl, {
      headers: {
        Authorization: `Bearer ${token.access_token}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to search tracks: ${response.statusText}`);
    }

    const data = await response.json();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return data.tracks.items.map((item: any) => ({
      id: item.id,
      name: item.name,
      artist: item.artists[0]?.name || 'Unknown Artist',
      imageUrl: item.album.images[0]?.url,
    }));

    return data as Artist;
  }

  async searchArtist(query: string): Promise<Artist[]> {
    const token = await this.getAuthToken();
    const searchUrl = `https://api.spotify.com/v1/search?q=${encodeURIComponent(
      query
    )}&type=artist&limit=1`;

    const response = await fetch(searchUrl, {
      headers: {
        Authorization: `Bearer ${token.access_token}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to search tracks: ${response.statusText}`);
    }
    const data = await response.json();
    console.log(data.artists.items);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return data.artists.items.map((item: any) => ({
      id: item.id,
      name: item.name,
      image: item.images,
    }));
  }
}
