import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MOVIES } from "@/data/movies";
import Link from "next/link";
import { Film, Star, Clock, Ticket } from "lucide-react";

export const metadata = {
  title: "Cartelera Completa | CineFlix",
  description: "Explora la lista completa de películas disponibles actualmente en nuestros complejos.",
};

export default function CarteleraSimplePage() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Header */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-red-500 tracking-normal block flex items-center gap-1.5">
              <Film className="w-3.5 h-3.5 text-red-500" />
              Programación Oficial
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-white">
              Cartelera de Películas
            </h1>
            <p className="text-neutral-400 text-xs sm:text-sm max-w-xl">
              Consulta las producciones en exhibición con sus duraciones, géneros y formatos.
            </p>
          </div>

          {/* High-End Showcase Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOVIES.map((movie) => (
              <div
                key={movie.id}
                className="relative w-full h-[460px] bg-black overflow-hidden shadow-2xl flex flex-col justify-end p-6 group"
              >
                {/* Full Bleed Poster Background */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover transition-transform duration-700 filter brightness-90 group-hover:scale-105"
                  />
                  {/* Soft Translucent Dark Gradient Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
                </div>

                {/* Card Badges */}
                <div className="absolute top-3 left-3 z-10 flex gap-2">
                  <span className="px-2 py-0.5 bg-black/80 text-white text-[11px] font-bold border border-neutral-800">
                    {movie.rating}
                  </span>
                  <span className="px-2 py-0.5 bg-red-600 text-white text-[11px] font-bold">
                    {movie.releaseYear}
                  </span>
                </div>

                {/* Details Overlay */}
                <div className="relative z-10 space-y-2">
                  <div className="flex items-center justify-between text-xs text-neutral-300">
                    <span className="flex items-center gap-1 font-bold text-white">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {movie.score} IMDb
                    </span>
                    <span className="flex items-center gap-1 text-neutral-300">
                      <Clock className="w-3.5 h-3.5 text-red-500" />
                      {movie.duration}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-heading text-white group-hover:text-red-500 transition-colors line-clamp-1">
                    {movie.title}
                  </h3>

                  <p className="text-neutral-300 text-xs line-clamp-2 leading-relaxed font-normal">
                    {movie.synopsis}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {movie.genre.map((g) => (
                      <span key={g} className="px-2 py-0.5 bg-black/80 text-[10px] text-neutral-300 border border-neutral-800">
                        {g}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/store?movie=${movie.id}`}
                      className="w-full py-2.5 font-bold text-xs text-white bg-red-600 hover:bg-red-700 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Ticket className="w-3.5 h-3.5" />
                      Ver Horarios y Comprar
                    </Link>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
