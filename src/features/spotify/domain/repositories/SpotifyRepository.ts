import { SpotifyToken } from '../entities/SpotifyToken';
import { Track } from '../entities/Track';

export interface SpotifyRepository {
  getAuthToken(): Promise<SpotifyToken>;
  search(query: string): Promise<Track[]>;
}
