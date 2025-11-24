// types/movie.ts
export interface Genre {
  id: number;
  name: string;
}

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  genre_ids: number[];
  adult: boolean;
  video: boolean;
  original_language: string;
  original_title: string;
  
  // Propriétés supplémentaires pour la page détail
  genres?: Genre[];
  runtime?: number;
  status?: string;
  budget?: number;
  revenue?: number;
  tagline?: string;
  production_companies?: {
    id: number;
    name: string;
    logo_path: string | null;
  }[];
}

export interface MovieCardProps {
  movie: Movie;
  onClick: () => void;
}