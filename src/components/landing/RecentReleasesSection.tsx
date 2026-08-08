"use client";

import Link from "next/link";
import { MOVIES } from "@/data/movies";
import { Star, Clock, Ticket, Sparkles } from "lucide-react";

export function RecentReleasesSection() {
  const recentMovies = MOVIES.filter((m) => m.isRecentRelease === true);

  return (
    <section className="py-12 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-red-500 tracking-normal block flex items-center gap-1.5 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-red-500" />
              Estrenos Recientes
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
              Últimos Estrenos en Cartelera
            </h2>
          </div>

          <p className="text-neutral-400 text-xs sm:text-sm max-w-md">
            Las novedades más esperadas de la pantalla grande disponibles en todos nuestros complejos.
          </p>
        </div>

        {/* High-End Movie Card Showcase Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recentMovies.map((movie) => (
            <div
              key={movie.id}
              className="relative w-full h-[420px] bg-black overflow-hidden shadow-2xl flex flex-col justify-end p-6 group"
            >
              {/* Full Bleed Poster Image */}
              <div className="absolute inset-0 z-0">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-full h-full object-cover transition-transform duration-700 filter brightness-90 group-hover:scale-105"
                />
                {/* Soft Translucent Dark Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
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

              {/* Content Overlay */}
              <div className="relative z-10 space-y-2">
                <div className="flex items-center justify-between text-xs text-neutral-300">
                  <span className="flex items-center gap-1 font-bold text-white">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {movie.score}
                  </span>
                  <span className="flex items-center gap-1 text-neutral-300">
                    <Clock className="w-3.5 h-3.5 text-red-500" />
                    {movie.duration}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-heading text-white group-hover:text-red-500 transition-colors line-clamp-1">
                  {movie.title}
                </h3>

                <p className="text-neutral-300 text-xs line-clamp-2 leading-relaxed">
                  {movie.synopsis}
                </p>

                <div className="pt-2">
                  <Link
                    href={`/store?movie=${movie.id}`}
                    className="w-full py-2.5 font-bold text-xs text-white bg-red-600 hover:bg-red-700 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Ticket className="w-3.5 h-3.5" />
                    Comprar Entradas
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
