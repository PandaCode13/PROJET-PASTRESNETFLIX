"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Movie } from "./type/Movie";

export default function TopPopularMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        // CORRECTION : Utilisez le bon chemin d'API
        const res = await fetch("/api/popular");
        const data = await res.json();
        setMovies(data);
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, []);

  if (loading) {
    return <p className="text-center py-10 text-gray-400">Chargement...</p>;
  }

  return (
    <section className="py-20 bg-[#111]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-8 text-white">Films populaires</h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {movies.map((movie) => (
            <div key={movie.id} className="group">
              <div className="rounded-lg overflow-hidden shadow-md">
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                  className="w-full h-72 object-cover group-hover:opacity-80 transition"
                />
              </div>

              <h3 className="mt-3 font-semibold text-white">
                {movie.title}
              </h3>

              <p className="text-gray-400 text-sm">
                {movie.release_date?.slice(0, 4)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}