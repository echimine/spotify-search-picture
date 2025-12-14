import { SpotifyToken } from '../entities/SpotifyToken';
import { Track } from '../entities/Track';
import { Artist } from '../entities/Artist';

export interface SpotifyRepository {
  getAuthToken(): Promise<SpotifyToken>;
  search(query: string): Promise<Track[]>;
  getArtist(artistId: string): Promise<Artist>;
  searchArtist(query: string): Promise<Artist[]>;
}
