"use client";

import { BRANCHES } from "@/data/branches";
import { Filter, MapPin, Tv, Languages, RotateCcw, ChevronDown } from "lucide-react";

interface StoreFiltersProps {
  selectedBranch: string;
  setSelectedBranch: (val: string) => void;
  selectedRoomType: string;
  setSelectedRoomType: (val: string) => void;
  selectedLanguage: string;
  setSelectedLanguage: (val: string) => void;
  onReset?: () => void;
}

export function StoreFilters({
  selectedBranch,
  setSelectedBranch,
  selectedRoomType,
  setSelectedRoomType,
  selectedLanguage,
  setSelectedLanguage,
  onReset,
}: StoreFiltersProps) {
  const roomTypes = ["Todos", "IMAX", "4D", "3D", "2D", "VIP"];
  const languages = ["Todos", "Subtitulada", "Doblada", "Español"];

  const hasActiveFilters =
    selectedBranch !== "ALL" ||
    selectedRoomType !== "ALL" ||
    selectedLanguage !== "ALL";

  const handleReset = () => {
    setSelectedBranch("ALL");
    setSelectedRoomType("ALL");
    setSelectedLanguage("ALL");
    if (onReset) onReset();
  };

  return (
    <div className="bg-white border border-neutral-200 p-5 shadow-sm space-y-4">
      
      {/* Filter Header */}
      <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-black text-white">
            <Filter className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-extrabold text-black font-heading tracking-normal">
            Filtrar Funciones & Horarios
          </h3>
        </div>

        {hasActiveFilters && (
          <button
            onClick={handleReset}
            className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Limpiar Filtros
          </button>
        )}
      </div>

      {/* 3 Select Filters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Filter 1: Sucursal */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-neutral-800 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-red-600" />
            Establecimiento / Sucursal
          </label>
          <div className="relative">
            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="w-full bg-neutral-50 hover:bg-neutral-100 border border-neutral-300 text-black text-xs font-semibold px-3.5 py-2.5 appearance-none focus:outline-none focus:border-red-600 transition-all cursor-pointer pr-10"
            >
              <option value="ALL">Todas las Sucursales</option>
              {BRANCHES.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name} ({b.shortName})
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-neutral-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Filter 2: Tipo de Sala */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-neutral-800 flex items-center gap-1.5">
            <Tv className="w-3.5 h-3.5 text-red-600" />
            Tipo de Sala
          </label>
          <div className="relative">
            <select
              value={selectedRoomType}
              onChange={(e) => setSelectedRoomType(e.target.value)}
              className="w-full bg-neutral-50 hover:bg-neutral-100 border border-neutral-300 text-black text-xs font-semibold px-3.5 py-2.5 appearance-none focus:outline-none focus:border-red-600 transition-all cursor-pointer pr-10"
            >
              {roomTypes.map((rt) => (
                <option key={rt} value={rt === "Todos" ? "ALL" : rt}>
                  {rt === "Todos" ? "Todos los tipos de sala" : `Salas ${rt}`}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-neutral-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Filter 3: Idioma */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-neutral-800 flex items-center gap-1.5">
            <Languages className="w-3.5 h-3.5 text-red-600" />
            Idioma de la Función
          </label>
          <div className="relative">
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="w-full bg-neutral-50 hover:bg-neutral-100 border border-neutral-300 text-black text-xs font-semibold px-3.5 py-2.5 appearance-none focus:outline-none focus:border-red-600 transition-all cursor-pointer pr-10"
            >
              {languages.map((lang) => (
                <option key={lang} value={lang === "Todos" ? "ALL" : lang}>
                  {lang === "Todos" ? "Todos los idiomas" : lang}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-neutral-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

      </div>
    </div>
  );
}
