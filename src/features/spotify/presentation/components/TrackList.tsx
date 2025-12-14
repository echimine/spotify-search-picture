/* eslint-disable @next/next/no-img-element */
import { Track } from '../../domain/entities/Track';

interface TrackListProps {
  tracks: Track[];
}

export function TrackList({ tracks }: TrackListProps) {
  if (tracks.length === 0) {
    return <div className="text-center text-gray-500">No tracks found.</div>;
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {tracks.map((track) => (
        <div
          key={track.id}
          className="bg-gray-800 p-4 rounded hover:bg-gray-700 transition"
        >
          {track.imageUrl && (
            <img
              src={track.imageUrl}
              alt={track.name}
              className="w-full aspect-square object-cover rounded mb-2"
            />
          )}
          <h3 className="font-bold text-white truncate">{track.name}</h3>
          <p className="text-sm text-gray-400 truncate">{track.artist}</p>
        </div>
      ))}
    </div>
  );
}
