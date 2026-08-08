"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { MOVIES } from "@/data/movies";
import { Play, Ticket, Star } from "lucide-react";

export function HeroSection() {
  const featuredMovies = MOVIES.filter((m) => m.isFeatured);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showTrailerModal, setShowTrailerModal] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredMovies.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [featuredMovies.length]);

  const currentMovie = featuredMovies[currentIndex] || featuredMovies[0];

  return (
    <section className="relative min-h-[75vh] bg-black text-white overflow-hidden flex items-center pt-20 pb-12">
      {/* Container Background Image - Full Bleed */}
      <div className="absolute inset-0 z-0">
        <img
          src={currentMovie.backdrop}
          alt={currentMovie.title}
          className="w-full h-full object-cover object-center transition-all duration-1000 filter brightness-90"
        />
        {/* Soft Translucent Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent w-full md:w-3/4" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl space-y-4">
          
          {/* Movie Specs */}
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-neutral-300 font-medium">
            <span className="text-white font-bold">{currentMovie.releaseYear}</span>
            <span className="px-2 py-0.5 bg-black/60 text-neutral-200 border border-neutral-700/80 backdrop-blur-sm">
              {currentMovie.duration}
            </span>
            <span className="px-2 py-0.5 bg-black/60 text-neutral-200 border border-neutral-700/80 backdrop-blur-sm">
              {currentMovie.rating}
            </span>
            <span className="flex items-center gap-1 text-white bg-black/70 px-2 py-0.5 border border-neutral-700/80 backdrop-blur-sm">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              {currentMovie.score} IMDb
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight text-white font-heading drop-shadow-md">
            {currentMovie.title}
          </h1>

          <p className="text-neutral-200 text-sm sm:text-base leading-relaxed font-normal line-clamp-3 max-w-xl drop-shadow-sm">
            {currentMovie.synopsis}
          </p>

          <div className="flex flex-wrap gap-2 text-xs text-neutral-300 pt-1">
            <span className="text-neutral-400 font-medium">Formatos:</span>
            <span className="font-semibold text-neutral-100">{currentMovie.roomTypes.join("  ")}</span>
          </div>

          {/* Compact Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={`/store?movie=${currentMovie.id}`}
              className="px-5 py-2.5 font-bold text-xs text-white bg-red-600 hover:bg-red-700 transition-colors flex items-center gap-2"
            >
              <Ticket className="w-4 h-4" />
              Comprar Entradas
            </Link>

            <button
              onClick={() => setShowTrailerModal(true)}
              className="px-5 py-2.5 font-semibold text-xs text-white bg-black/70 hover:bg-black border border-neutral-600 backdrop-blur-sm transition-colors flex items-center gap-2"
            >
              <Play className="w-3.5 h-3.5 text-white fill-white" />
              Ver Tráiler
            </button>
          </div>

        </div>
      </div>

      {/* Trailer Modal */}
      {showTrailerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90">
          <div className="w-full max-w-4xl bg-black border border-neutral-800 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-900 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2 font-heading">
                <Play className="w-4 h-4 text-red-600 fill-red-600" />
                Tráiler: {currentMovie.title}
              </h3>
              <button
                onClick={() => setShowTrailerModal(false)}
                className="text-neutral-400 hover:text-white text-xs px-3 py-1 bg-neutral-900 border border-neutral-800"
              >
                Cerrar ✕
              </button>
            </div>

            <div className="aspect-video w-full bg-black relative flex items-center justify-center border border-neutral-900">
              <img
                src={currentMovie.backdrop}
                alt="Trailer preview"
                className="w-full h-full object-cover filter brightness-60"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 space-y-2">
                <div className="w-14 h-14 bg-red-600 flex items-center justify-center">
                  <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                </div>
                <p className="text-neutral-200 text-xs font-medium">Avance en HD</p>
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <Link
                href={`/store?movie=${currentMovie.id}`}
                onClick={() => setShowTrailerModal(false)}
                className="px-5 py-2 font-bold text-xs text-white bg-red-600 hover:bg-red-700"
              >
                Ir a comprar entradas
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
