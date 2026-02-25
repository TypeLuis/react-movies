import type { OmdbMovie } from "../App";

// define the props we're recieving when calling component
type MovieDisplayProps = {
  movie: OmdbMovie | null
}

export default function MovieDisplay({ movie }: MovieDisplayProps) {
  const loaded = () => {
    if (!movie) return null;

    if (movie.Response === "False") return <h1>{movie.Error ?? "No Movie to Display"}</h1>;

    return (
      <>
        <h1>{movie.Title}</h1>
        <h2>{movie.Genre}</h2>
        {movie.Poster && movie.Poster !== "N/A" ? (
          <img src={movie.Poster} alt={movie.Title} />
        ) : (
          <p>No poster available</p>
        )}
        <h2>{movie.Year}</h2>
        {movie.Plot && <p>{movie.Plot}</p>}
      </>
    )
  }

  const loading = () => <h1>No Movie to Display</h1>

  return movie ? loaded() : loading();
}