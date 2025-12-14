import { SearchArtistUseCase } from '@/src/features/spotify/domain/usecases/search-artist-usecase';
import { SearchTracks } from '../src/features/spotify/domain/usecases/SearchTracks';
import { SearchBar } from '../src/features/spotify/presentation/components/SearchBar';
import { TrackList } from '../src/features/spotify/presentation/components/TrackList';
import { getSpotifyServerClient } from '../vendor/spotify/client-server';

export default async function Home(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const query = typeof searchParams.q === 'string' ? searchParams.q : undefined;

  const spotifyClient = getSpotifyServerClient();
  const searchTracks = new SearchTracks(spotifyClient);
  const searchArtistsByName = new SearchArtistUseCase(spotifyClient);
  const tracks = query ? await searchTracks.execute(query) : [];
  const artists = query ? await searchArtistsByName.execute(query) : [];
  console.log(artists);
  return (
    <main className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center text-green-500">
          Spotify Picture Search
        </h1>
        <SearchBar />
        {query && <TrackList tracks={tracks} />}
      </div>
    </main>
  );
}
