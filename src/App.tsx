import { useEffect, useState } from "react";
import "./App.css";
import MovieDisplay from "./components/MovieDisplay";
import Form from "./components/Form";

export type OmdbMovie = {
  Title: string;
  Year: string;
  Genre: string;
  Poster: string;
  Plot?: string;
  Rated?: string;
  Runtime?: string;
  imdbID?: string;
  Response: "True" | "False";
  Error?: string;
}

export default function App() {
  const apiKey = "98e3fb1f"

  const [movie, setMovie] = useState<OmdbMovie | null>(null)

  const getMovie = async (searchTerm: string): Promise<void> => {

    const params = new URLSearchParams({
      apikey: apiKey,
      t: searchTerm
    })

    try {

      // encodeURIComponent - Built into JS, It converts text into a format safe for URLs.
      // const response = await fetch(
      //   `https://www.omdbapi.com/?apikey=${apiKey}&t=${encodeURIComponent(
      //     searchTerm
      //   )}`
      // )

      // using new URLSearchParams make the params key:value pairs and automatically encodes everything
      const response = await fetch(
        `https://www.omdbapi.com/?${params}`
      )

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data: OmdbMovie = await response.json()

      setMovie(data)
    } catch (e) {
      console.error(e);
      setMovie({
        Title: "",
        Year: "",
        Genre: "",
        Poster: "",
        Response: "False",
        Error: "Network error. Please try again."
      })
    }
  }

  useEffect(() => {
    getMovie("Clueless")
  }, [])

  return (
    <div className="App">
      <Form moviesearch={getMovie} />
      <MovieDisplay movie={movie} />
    </div>
  );
}