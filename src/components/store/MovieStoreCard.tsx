"use client";

import { Movie, Showtime } from "@/data/movies";
import { BRANCHES, Branch } from "@/data/branches";
import { Clock, Star, MapPin } from "lucide-react";

interface MovieStoreCardProps {
  movie: Movie;
  selectedBranchId: string;
  selectedRoomType: string;
  selectedLanguage: string;
  onSelectShowtime: (movie: Movie, branch: Branch, showtime: Showtime) => void;
}

export function MovieStoreCard({
  movie,
  selectedBranchId,
  selectedRoomType,
  selectedLanguage,
  onSelectShowtime,
}: MovieStoreCardProps) {
  
  const availableBranchIds = Object.keys(movie.showtimesByBranch).filter((bId) => {
    if (selectedBranchId !== "all" && bId !== selectedBranchId) return false;
    return true;
  });

  return (
    <div
      id={`movie-${movie.id}`}
      className="bg-white border border-neutral-200 transition-all overflow-hidden flex flex-col md:flex-row"
    >
      {/* Poster Image */}
      <div className="md:w-60 h-72 md:h-auto relative shrink-0 bg-black">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3">
          <span className="px-2 py-0.5 bg-black text-white text-xs font-semibold">
            {movie.rating}
          </span>
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold bg-black/80 p-2">
          <span className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {movie.score}
          </span>
          <span className="flex items-center gap-1 text-neutral-300">
            <Clock className="w-3.5 h-3.5 text-red-500" />
            {movie.duration}
          </span>
        </div>
      </div>

      {/* Details & Showtimes */}
      <div className="p-6 md:p-8 flex-grow space-y-5 flex flex-col justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl font-bold font-heading text-black">
              {movie.title}
            </h3>
            <span className="text-lg font-bold text-red-600">
              $ {movie.price.toLocaleString("es-AR")}
            </span>
          </div>

          <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
            {movie.synopsis}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {movie.roomTypes.map((rt) => (
              <span key={rt} className="px-2 py-0.5 text-xs font-semibold bg-neutral-100 text-neutral-800 border border-neutral-200">
                {rt}
              </span>
            ))}
          </div>
        </div>

        {/* Showtimes */}
        <div className="space-y-3 pt-3 border-t border-neutral-100">
          <h4 className="text-xs font-semibold text-neutral-500">
            Horarios Disponibles por Sucursal
          </h4>

          {availableBranchIds.length === 0 ? (
            <p className="text-xs text-neutral-400 italic">No hay funciones con los filtros aplicados.</p>
          ) : (
            availableBranchIds.map((bId) => {
              const branchInfo = BRANCHES.find((b) => b.id === bId);
              if (!branchInfo) return null;

              const allShowtimes = movie.showtimesByBranch[bId] || [];
              const filteredShowtimes = allShowtimes.filter((st) => {
                if (selectedRoomType !== "all" && st.format !== selectedRoomType) return false;
                if (selectedLanguage !== "all" && st.lang !== selectedLanguage) return false;
                return true;
              });

              if (filteredShowtimes.length === 0) return null;

              return (
                <div key={bId} className="space-y-2 bg-neutral-50 p-3 border border-neutral-200">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-800">
                    <MapPin className="w-3.5 h-3.5 text-red-600 shrink-0" />
                    <span>{branchInfo.name}</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {filteredShowtimes.map((st) => (
                      <button
                        key={st.id}
                        onClick={() => onSelectShowtime(movie, branchInfo, st)}
                        className="px-3 py-1.5 bg-white hover:bg-red-600 text-neutral-900 hover:text-white border border-neutral-300 font-bold text-xs transition-colors flex items-center gap-1.5"
                      >
                        <span>{st.time} hs</span>
                        <span className="text-[10px] opacity-75">
                          ({st.format} • {st.lang})
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
}
