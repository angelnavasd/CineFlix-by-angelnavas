"use client";

import { useState, useEffect } from "react";
import { MOVIES } from "@/data/movies";
import { ChevronLeft, ChevronRight, Ticket, Star } from "lucide-react";

export function StoreHeroCarousel() {
  const featured = MOVIES.filter((m) => m.isFeatured || m.isTrending);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % featured.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [featured.length]);

  const movie = featured[activeIdx] || featured[0];

  return (
    <section className="relative w-full h-[460px] bg-black text-white overflow-hidden shadow-md border-b border-neutral-800">
      {/* Full-width Backdrop Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={movie.backdrop}
          alt={movie.title}
          className="w-full h-full object-cover filter brightness-[0.35] transition-opacity duration-1000"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-end pb-12 sm:pb-16">
        <div className="max-w-2xl space-y-4">
          
          {/* Subtle secondary specs */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-300 font-medium">
            <span className="font-semibold text-white">{movie.releaseYear}</span>
            <span>•</span>
            <span>{movie.duration}</span>
            <span>•</span>
            <span className="px-1.5 py-0.5 bg-neutral-900 border border-neutral-700 text-neutral-200">
              {movie.rating}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-white">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              {movie.score} IMDb
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold font-heading text-white tracking-normal leading-tight">
            {movie.title}
          </h2>

          <p className="text-neutral-300 text-sm sm:text-base line-clamp-2 leading-relaxed font-normal">
            {movie.synopsis}
          </p>

          <div className="pt-2">
            <a
              href={`#movie-${movie.id}`}
              className="inline-flex items-center gap-2 px-7 py-3 text-sm font-bold text-white bg-red-600 hover:bg-red-700 transition-colors"
            >
              <Ticket className="w-4 h-4" />
              Seleccionar Horarios
            </a>
          </div>
        </div>
      </div>

      {/* Manual Slide Controls */}
      <button
        onClick={() => setActiveIdx((prev) => (prev === 0 ? featured.length - 1 : prev - 1))}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-black/70 hover:bg-red-600 text-white transition-colors"
        aria-label="Anterior"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={() => setActiveIdx((prev) => (prev + 1) % featured.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-black/70 hover:bg-red-600 text-white transition-colors"
        aria-label="Siguiente"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {featured.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIdx(idx)}
            className={`h-1 transition-all ${
              idx === activeIdx ? "w-6 bg-red-600" : "w-2 bg-neutral-600"
            }`}
            aria-label={`Ir a slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
