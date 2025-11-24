'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Movie } from '../../type/Movie';

export default function MovieDetailPage() {
  const router = useRouter();
  const params = useParams();
  const movieId = params.id as string;

  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${movieId}?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=fr-FR`
        );

        if (!response.ok) {
          throw new Error('Film non trouvé');
        }

        const data = await response.json();
        setMovie(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Une erreur est survenue');
      } finally {
        setLoading(false);
      }
    };

    if (movieId) {
      fetchMovieDetails();
    }
  }, [movieId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Chargement du film...</div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-center">
          <div className="text-red-500 text-xl mb-4">Erreur: {error || 'Film non trouvé'}</div>
          <button
            onClick={() => router.push('/catalogue')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
          >
            Retour au catalogue
          </button>
        </div>
      </div>
    );
  }

  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : '/placeholder-movie.jpg';

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
    : null;

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 
              className="text-2xl font-bold text-red-600 cursor-pointer"
              onClick={() => router.push('/')}
            >
              PasTrèsNetflix
            </h1>
            <button
              onClick={() => router.push('/catalogue')}
              className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg transition-colors"
            >
              Retour au catalogue
            </button>
          </div>
        </div>
      </header>

      {/* Hero avec backdrop */}
      {backdropUrl && (
        <div 
          className="h-64 bg-cover bg-center relative"
          style={{ backgroundImage: `url(${backdropUrl})` }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        </div>
      )}

      {/* Contenu principal */}
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Affiche du film */}
          <div className="lg:w-1/3 flex justify-center">
            <img
              src={imageUrl}
              alt={movie.title}
              className="w-2800 h-auto rounded-lg shadow-2xl"
            />
          </div>

          {/* Détails du film */}
          <div className="lg:w-1/3">
            <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>
            
            {/* Informations principales */}
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center bg-yellow-500 text-black px-3 py-1 rounded-full">
                <span className="font-bold">⭐ {movie.vote_average.toFixed(1)}/10</span>
              </div>
              <div className="bg-gray-700 px-3 py-1 rounded-full">
                <span>{new Date(movie.release_date).getFullYear()}</span>
              </div>
              <div className="bg-gray-700 px-3 py-1 rounded-full">
                <span>⏱️ {movie.runtime} min</span>
              </div>
              <div className="bg-gray-700 px-3 py-1 rounded-full">
                <span>👥 {movie.popularity.toFixed(0)}</span>
              </div>
            </div>

            {/* Genres */}
            {movie.genres && movie.genres.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Genres</h3>
                <div className="flex flex-wrap gap-2">
                  {movie.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="bg-red-600 px-3 py-1 rounded-full text-sm"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Synopsis */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Synopsis</h3>
              <p className="text-gray-300 leading-relaxed">
                {movie.overview || 'Aucun synopsis disponible.'}
              </p>
            </div>

            {/* Informations supplémentaires */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Statut */}
              <div>
                <h4 className="font-semibold text-gray-400 mb-1">Statut</h4>
                <p className="capitalize">{movie.status?.toLowerCase() || 'Inconnu'}</p>
              </div>

              {/* Langue originale */}
              <div>
                <h4 className="font-semibold text-gray-400 mb-1">Langue originale</h4>
                <p className="uppercase">{movie.original_language}</p>
              </div>

              {/* Budget */}
              {movie.budget > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-400 mb-1">Budget</h4>
                  <p>{movie.budget.toLocaleString()} $</p>
                </div>
              )}

              {/* Recettes */}
              {movie.revenue > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-400 mb-1">Recettes</h4>
                  <p>{movie.revenue.toLocaleString()} $</p>
                </div>
              )}
            </div>

            {/* Bouton retour */}
            <div className="mt-8">
              <button
                onClick={() => router.push('/catalogue')}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg transition-colors font-semibold"
              >
                ← Retour au catalogue
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}