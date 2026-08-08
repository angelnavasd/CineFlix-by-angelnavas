"use client";

import { useState } from "react";
import Link from "next/link";
import { BRANCHES, Branch } from "@/data/branches";
import { MapPin, Phone, Clock, Tv, ArrowRight, Sparkles, Navigation } from "lucide-react";

export function BranchMapSection() {
  const [selectedBranch, setSelectedBranch] = useState<Branch>(BRANCHES[0]);

  return (
    <section className="py-10 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        
        {/* Header */}
        <div className="space-y-1">
          <span className="text-xs font-bold text-red-500 tracking-normal block flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-red-500" />
            Presencia en la Ciudad
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
            Nuestros Complejos Cinematográficos
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm max-w-xl">
            Explora las instalaciones, número de salas y servicios exclusivos de cada sucursal.
          </p>
        </div>

        {/* Main Location Showcase Card */}
        <div className="relative w-full min-h-[460px] bg-black overflow-hidden shadow-2xl flex items-center">
          
          {/* Full Bleed Background Image with Clear Brightness */}
          <div className="absolute inset-0 z-0">
            <img
              src={selectedBranch.image}
              alt={selectedBranch.name}
              className="w-full h-full object-cover filter brightness-[0.8] transition-all duration-1000 scale-105"
            />
            {/* Smooth Translucent Dark Overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent w-full md:w-3/4" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
          </div>

          {/* Interactive Content Grid */}
          <div className="relative z-10 w-full p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Info Column (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 bg-red-600/40 border border-red-500/50 text-red-300 text-[11px] font-bold backdrop-blur-sm">
                  <Navigation className="w-3 h-3 text-red-300" />
                  {selectedBranch.city}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-white leading-snug drop-shadow-md">
                  {selectedBranch.name}
                </h3>
                <p className="text-neutral-200 text-xs sm:text-sm flex items-center gap-1.5 drop-shadow-sm">
                  <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                  {selectedBranch.address}
                </p>
              </div>

              {/* Rich Icon Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1 text-xs">
                <div className="p-3 bg-black/60 border border-neutral-700/80 backdrop-blur-md space-y-1">
                  <div className="flex items-center gap-1.5 text-neutral-300 font-medium">
                    <Tv className="w-3.5 h-3.5 text-red-500" />
                    <span>Pantallas</span>
                  </div>
                  <div className="font-bold text-white text-xs">{selectedBranch.screens} Salas Activas</div>
                </div>

                <div className="p-3 bg-black/60 border border-neutral-700/80 backdrop-blur-md space-y-1">
                  <div className="flex items-center gap-1.5 text-neutral-300 font-medium">
                    <Clock className="w-3.5 h-3.5 text-red-500" />
                    <span>Horarios</span>
                  </div>
                  <div className="font-bold text-white text-[11px] leading-tight">{selectedBranch.hours}</div>
                </div>

                <div className="p-3 bg-black/60 border border-neutral-700/80 backdrop-blur-md space-y-1 col-span-2 sm:col-span-1">
                  <div className="flex items-center gap-1.5 text-neutral-300 font-medium">
                    <Phone className="w-3.5 h-3.5 text-red-500" />
                    <span>Teléfono</span>
                  </div>
                  <div className="font-bold text-white text-xs">{selectedBranch.phone}</div>
                </div>
              </div>

              {/* Amenities Feature Badges */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[11px] font-semibold text-neutral-300 uppercase tracking-normal block drop-shadow-sm">
                  Servicios Disponibles
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedBranch.amenities.map((am) => (
                    <span
                      key={am.name}
                      className="px-3 py-1.5 bg-black/70 border border-neutral-700 text-neutral-100 text-xs font-medium flex items-center gap-2 backdrop-blur-md"
                    >
                      <Sparkles className="w-3 h-3 text-red-500" />
                      {am.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <Link
                  href={`/store?branch=${selectedBranch.id}`}
                  className="px-5 py-2.5 font-bold text-xs text-white bg-red-600 hover:bg-red-700 transition-colors inline-flex items-center gap-2 shadow-md"
                >
                  Ver Cartelera de {selectedBranch.shortName}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

            </div>

            {/* Right Interactive Branch Selection Stack */}
            <div className="lg:col-span-5 space-y-2.5">
              <span className="text-xs font-bold text-neutral-300 uppercase tracking-normal block pb-1 drop-shadow-sm">
                Selecciona una Sucursal
              </span>

              {BRANCHES.map((b) => {
                const isSelected = selectedBranch.id === b.id;

                return (
                  <button
                    key={b.id}
                    onClick={() => setSelectedBranch(b)}
                    className={`w-full p-3.5 text-left transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? "bg-red-600 text-white shadow-lg"
                        : "bg-black/75 hover:bg-black text-neutral-200 border border-neutral-700 backdrop-blur-md"
                    }`}
                  >
                    <div className="space-y-0.5">
                      <h4 className="font-bold text-xs sm:text-sm flex items-center gap-2 font-heading">
                        <MapPin className={`w-3.5 h-3.5 ${isSelected ? "text-white" : "text-red-500"}`} />
                        {b.name}
                      </h4>
                      <p className={`text-[11px] ${isSelected ? "text-neutral-100" : "text-neutral-300"}`}>
                        {b.address}
                      </p>
                    </div>

                    <div className="text-right shrink-0 ml-2">
                      <span className={`text-[11px] font-bold block ${isSelected ? "text-white" : "text-neutral-300"}`}>
                        {b.screens} Salas
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
