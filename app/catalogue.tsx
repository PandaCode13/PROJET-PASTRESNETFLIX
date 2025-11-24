// app/catalogue/page.tsx
import React from 'react';
import Header from './shared/Header';
import Footer from './shared/Footer';
import Link from 'next/link';

export default function CataloguePage() {
  return (
    <div className="min-h-screen bg-netflix-black text-white pt-16"> {/* pt-16 pour compenser le header fixe */}
      <Header />
      
      <main className="min-h-screen">
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h1 className="text-4xl font-bold mb-8">Catalogue Complet</h1>
            <p className="text-gray-300 mb-8">
              Découvrez tous nos films et séries disponibles.
            </p>
            
            <div className="bg-gray-800 rounded-lg p-8 text-center">
              <p className="text-gray-400 mb-4">Catalogue en cours de développement...</p>
              <Link 
                href="/"
                className="px-6 py-2 rounded bg-red-600 text-white hover:bg-red-700 transition"
              >
                Retour à l'accueil
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}