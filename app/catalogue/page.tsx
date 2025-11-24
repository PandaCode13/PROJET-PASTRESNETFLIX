'use client';

import { useState, useEffect, useMemo, useCallback, useRef, ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';
import MovieCard from './MovieCard';
import { Movie } from '../type/Movie';

export default function MoviesPage() {
  const router = useRouter();
  const searchInputRef = useRef<HTMLInputElement>(null);
  
  const [movies, setMovies] = useState<Movie[]>([]);
  const [filteredMovies, setFilteredMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [minPopularity, setMinPopularity] = useState(0);

  // Focus automatique sur la barre de recherche
  useEffect(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  // Récupération des films depuis l'API TMDb
  const fetchMovies = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Utilisez NEXT_PUBLIC_TMDB_API_KEY au lieu de TMDB_API_KEY
      const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;
      
      if (!apiKey) {
        throw new Error('Clé API non configurée');
      }
      
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=fr-FR&page=1`
      );
      
      if (!response.ok) {
        throw new Error(`Erreur ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      setMovies(data.results || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  // Le reste du code reste identique...
  // Filtrage et recherche des films avec useMemo
  const applyFilters = useMemo(() => {
    return movies.filter(movie => {
      const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRating = movie.vote_average >= minRating;
      const matchesPopularity = movie.popularity >= minPopularity;
      
      return matchesSearch && matchesRating && matchesPopularity;
    });
  }, [movies, searchTerm, minRating, minPopularity]);

  useEffect(() => {
    setFilteredMovies(applyFilters);
  }, [applyFilters]);

  // Gestion de la recherche
  const handleSearch = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  }, []);

  // Gestion des filtres
  const handleRatingChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setMinRating(Number(e.target.value));
  }, []);

  const handlePopularityChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setMinPopularity(Number(e.target.value));
  }, []);

  // Réinitialisation des filtres
  const resetFilters = useCallback(() => {
    setSearchTerm('');
    setMinRating(0);
    setMinPopularity(0);
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Chargement des films...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-center">
          <div className="text-red-500 text-xl mb-4">Erreur: {error}</div>
          <button 
            onClick={fetchMovies}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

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
              onClick={() => router.push('/')}
              className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg transition-colors"
            >
              Retour à l'accueil
            </button>
          </div>
        </div>
      </header>

      {/* Contenu principal */}
      <main className="container mx-auto px-4 py-8">
        {/* Titre et description */}
        <section className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Notre Catalogue de Films</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Découvrez notre vaste collection de films. Utilisez les filtres pour trouver 
            précisément ce que vous cherchez.
          </p>
        </section>

        {/* Barre de recherche et filtres */}
        <section className="bg-gray-800 rounded-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Barre de recherche */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Rechercher un film
              </label>
              <input
                ref={searchInputRef}
                type="text"
                value={searchTerm}
                onChange={handleSearch}
                placeholder="Titre du film..."
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            {/* Filtre par note */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Note minimum: {minRating}+
              </label>
              <input
                type="range"
                min="0"
                max="10"
                step="0.5"
                value={minRating}
                onChange={handleRatingChange}
                className="w-full accent-red-600"
              />
            </div>

            {/* Filtre par popularité */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Popularité minimum: {Math.round(minPopularity)}
              </label>
              <input
                type="range"
                min="0"
                max="1000"
                step="50"
                value={minPopularity}
                onChange={handlePopularityChange}
                className="w-full accent-red-600"
              />
            </div>
          </div>

          {/* Bouton réinitialiser */}
          <div className="flex justify-end mt-4">
            <button
              onClick={resetFilters}
              className="bg-gray-600 hover:bg-gray-500 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Réinitialiser les filtres
            </button>
          </div>
        </section>

        {/* Résultats */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">
              Films {filteredMovies.length > 0 && `(${filteredMovies.length})`}
            </h2>
            {filteredMovies.length === 0 && !loading && (
              <p className="text-gray-400">Aucun film trouvé</p>
            )}
          </div>

          {/* Grid des films */}
          {filteredMovies.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {filteredMovies.map((movie) => (
                <MovieCard 
                  key={movie.id} 
                  movie={movie}
                  onClick={() => router.push(`/movies/${movie.id}`)}
                />
              ))}
            </div>
          )}

          {/* Message aucun résultat */}
          {filteredMovies.length === 0 && !loading && (
            <div className="text-center py-12">
              <div className="text-gray-400 text-lg mb-4">
                Aucun film ne correspond à vos critères de recherche.
              </div>
              <button
                onClick={resetFilters}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-colors"
              >
                Voir tous les films
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}