import { Track } from '../entities/Track';
import { SpotifyRepository } from '../repositories/SpotifyRepository';

export class SearchTracks {
  constructor(private readonly spotifyRepository: SpotifyRepository) {}

  async execute(query: string): Promise<Track[]> {
    return this.spotifyRepository.search(query);
  }
}
