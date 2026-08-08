"use client";

import { useState, useMemo } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StoreHeroCarousel } from "@/components/store/StoreHeroCarousel";
import { StoreFilters } from "@/components/store/StoreFilters";
import { MovieStoreCard } from "@/components/store/MovieStoreCard";
import { BookingModal } from "@/components/checkout/BookingModal";
import { MOVIES, Movie, Showtime } from "@/data/movies";
import { Branch } from "@/data/branches";
import { ShoppingBag, Film } from "lucide-react";

export default function StorePage() {
  const [selectedBranch, setSelectedBranch] = useState<string>("all");
  const [selectedRoomType, setSelectedRoomType] = useState<string>("all");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("all");

  const [activeBooking, setActiveBooking] = useState<{
    movie: Movie;
    branch: Branch;
    showtime: Showtime;
  } | null>(null);

  const filteredMovies = useMemo(() => {
    return MOVIES.filter((movie) => {
      const branchesWithShowtimes = Object.keys(movie.showtimesByBranch);
      if (selectedBranch !== "all" && !branchesWithShowtimes.includes(selectedBranch)) {
        return false;
      }

      const candidateBranches = selectedBranch === "all" ? branchesWithShowtimes : [selectedBranch];
      let hasMatchingShowtime = false;

      for (const bId of candidateBranches) {
        const showtimes = movie.showtimesByBranch[bId] || [];
        for (const st of showtimes) {
          const matchRoom = selectedRoomType === "all" || st.format === selectedRoomType;
          const matchLang = selectedLanguage === "all" || st.lang === selectedLanguage;
          if (matchRoom && matchLang) {
            hasMatchingShowtime = true;
            break;
          }
        }
        if (hasMatchingShowtime) break;
      }

      return hasMatchingShowtime;
    });
  }, [selectedBranch, selectedRoomType, selectedLanguage]);

  const handleResetFilters = () => {
    setSelectedBranch("all");
    setSelectedRoomType("all");
    setSelectedLanguage("all");
  };

  return (
    <div className="min-h-screen bg-neutral-100 text-black flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow">
        <StoreHeroCarousel />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-neutral-200 pb-6">
            <div>
              <span className="text-xs font-semibold text-red-600 tracking-normal block mb-1">
                Boletería Digital
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold font-heading text-black">
                Venta y Reserva de Entradas
              </h1>
              <p className="text-neutral-600 text-sm mt-1">
                Filtra por complejo, formato de sala e idioma para elegir tus asientos en tiempo real.
              </p>
            </div>

            <div className="text-xs text-neutral-600 font-semibold bg-white px-4 py-2 border border-neutral-200">
              Mostrando <span className="text-red-600 font-bold">{filteredMovies.length}</span> película(s)
            </div>
          </div>

          <StoreFilters
            selectedBranch={selectedBranch}
            setSelectedBranch={setSelectedBranch}
            selectedRoomType={selectedRoomType}
            setSelectedRoomType={setSelectedRoomType}
            selectedLanguage={selectedLanguage}
            setSelectedLanguage={setSelectedLanguage}
            onReset={handleResetFilters}
          />

          <div className="space-y-6">
            {filteredMovies.length === 0 ? (
              <div className="bg-white p-12 text-center border border-neutral-200 space-y-4">
                <Film className="w-10 h-10 text-neutral-400 mx-auto" />
                <h3 className="text-base font-bold text-black font-heading">No hay funciones disponibles con los filtros aplicados</h3>
                <p className="text-xs text-neutral-500 max-w-md mx-auto">
                  Modifica la sucursal, el formato o el idioma para ver más opciones en nuestra cartelera.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 transition-colors"
                >
                  Restablecer Filtros
                </button>
              </div>
            ) : (
              filteredMovies.map((movie) => (
                <MovieStoreCard
                  key={movie.id}
                  movie={movie}
                  selectedBranchId={selectedBranch}
                  selectedRoomType={selectedRoomType}
                  selectedLanguage={selectedLanguage}
                  onSelectShowtime={(movie, branch, showtime) =>
                    setActiveBooking({ movie, branch, showtime })
                  }
                />
              ))
            )}
          </div>

        </div>
      </main>

      {activeBooking && (
        <BookingModal
          movie={activeBooking.movie}
          branch={activeBooking.branch}
          showtime={activeBooking.showtime}
          onClose={() => setActiveBooking(null)}
        />
      )}

      <Footer />
    </div>
  );
}
