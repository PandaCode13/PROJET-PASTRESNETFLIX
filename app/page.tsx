import React from 'react';
import Header from './shared/Header';
import './globals.css';
import Link from 'next/link';
import CataloguePage from './catalogue';
import Footer from './shared/Footer';
import TopPopularMovies from './TopPopularMovies';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-netflix-black text-white">
      <Header />
      
      {/* Hero Section */}
      <section className="hero-section min-h-[80vh] flex items-center justify-center relative">
        <div 
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1489599809505-7c8e1c75ce13?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
          }}
        />
        {/* Overlay sombre pour améliorer la lisibilité */}
        <div className="absolute inset-0 bg-black/60"></div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-shadow-lg">
            Des films, des séries,
            <br />
            <span className="text-red-500">sans engagement</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
            Streaming haute qualité, sans abonnement. 
            <br />
            Découvrez des milliers de titres quand vous voulez.
          </p>
          <Link 
            className="px-8 py-3 rounded-md transition-all duration-300 bg-linear-to-r from-red-600 to-orange-600 text-white hover:from-red-700 hover:to-orange-700 shadow-lg hover:shadow-xl hover:shadow-red-500/20 inline-block mt-10"
            href="/catalogue"
          >
            Voir le catalogue complet
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            Pourquoi <span className="text-red-500">PasTrèsNetflix</span> ?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Carte 1 */}
            <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-red-500 transition-all duration-300 text-center">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-bold mb-4">Streaming Instantané</h3>
              <p className="text-gray-300">
                Lecture sans buffering, qualité 4K disponible, compatible tous appareils
              </p>
            </div>

            {/* Carte 2 */}
            <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-red-500 transition-all duration-300 text-center">
              <div className="text-4xl mb-4">🎬</div>
              <h3 className="text-xl font-bold mb-4">Catalogue Riche</h3>
              <p className="text-gray-300">
                Des milliers de films et séries, mises à jour quotidiennes, contenus exclusifs
              </p>
            </div>

            {/* Carte 3 */}
            <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-red-500 transition-all duration-300 text-center">
              <div className="text-4xl mb-4">💫</div>
              <h3 className="text-xl font-bold mb-4">Interface Immersive</h3>
              <p className="text-gray-300">
                Navigation intuitive, recommandations personnalisées, design épuré
              </p>
            </div>
          </div>
        </div>
      </section>

      <TopPopularMovies />

      {/* Section de recherche */}
      <div className='bg-black/80 py-16 text-center'>
        <h2 className='text-3xl font-bold mb-6'>Trouvez votre prochain film ou série</h2>
        <p className="text-gray-500 mb-8">
          Vos films préférés, sans les frais. Explorez notre catalogue complet et <br /> 
          trouvez votre prochain film coup de cœur.
        </p>
        <Link 
          href="/catalogue"
          className="px-8 py-3 rounded-md transition-all duration-300 bg-linear-to-r from-red-600 to-orange-600 text-white hover:from-red-700 hover:to-orange-700 shadow-lg hover:shadow-xl hover:shadow-red-500/20 inline-block"
        >
          Explorer le catalogue complet
        </Link>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}