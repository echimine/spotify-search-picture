import { Artist } from '../entities/Artist';
import { SpotifyRepository } from '../repositories/SpotifyRepository';

export class SearchArtistUseCase {
  constructor(private readonly spotifyRepository: SpotifyRepository) {}

  async execute(query: string): Promise<Artist[]> {
    return this.spotifyRepository.searchArtist(query);
  }
}
