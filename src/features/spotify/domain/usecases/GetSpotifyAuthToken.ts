import { SpotifyToken } from '../entities/SpotifyToken';
import { SpotifyRepository } from '../repositories/SpotifyRepository';

export class GetSpotifyAuthToken {
  constructor(private spotifyRepository: SpotifyRepository) {}

  async execute(): Promise<SpotifyToken> {
    return this.spotifyRepository.getAuthToken();
  }
}
