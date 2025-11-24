// app/shared/Header.tsx
import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-black/80 backdrop-blur-sm fixed w-full z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-red-500">
            PasTrèsNetflix
          </Link>
          
          {/* Navigation */}
          <div className="flex space-x-6">
            <Link 
              href="/" 
              className="text-white hover:text-red-500 transition"
            >
              Accueil
            </Link>
            <Link 
              href="/catalogue" 
              className="text-white hover:text-red-500 transition"
            >
              Catalogue
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}