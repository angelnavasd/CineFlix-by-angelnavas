"use client";

import { useState, useEffect } from "react";
import { Tv, Sparkles, Armchair, Volume2 } from "lucide-react";

export function AmenitiesSection() {
  const experiences = [
    {
      id: "exp-1",
      title: "Salas IMAX Laser 4K",
      category: "Formato Monumental",
      description: "Proyección láser de doble motor 4K sobre pantallas monumentales de piso a cielo con relación de aspecto expandida y sintonía acústica personalizada.",
      icon: Tv,
      image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=1600&auto=format&fit=crop"
    },
    {
      id: "exp-2",
      title: "Experiencia 4DX E-Motion",
      category: "Efectos Ambientales",
      description: "Butacas inteligentes con 21 movimientos fluidos sincronizados y efectos ambientales reales de viento, lluvia, niebla y aromas.",
      icon: Sparkles,
      image: "https://images.unsplash.com/photo-1595769816263-9b910be24d5f?q=80&w=1600&auto=format&fit=crop"
    },
    {
      id: "exp-3",
      title: "Salas VIP Premier Lounge",
      category: "Confort Absoluto",
      description: "Sillones de cuero reclinables de 180° con mesita auxiliar, espacio amplio entre filas y servicio exclusivo de mozo a la butaca.",
      icon: Armchair,
      image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1600&auto=format&fit=crop"
    },
    {
      id: "exp-4",
      title: "Sonido Inmersivo Dolby Atmos",
      category: "Acústica 360°",
      description: "Ecosistema de audio tridimensional que posiciona objetos de sonido de forma independiente en cualquier punto del espacio.",
      icon: Volume2,
      image: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?q=80&w=1600&auto=format&fit=crop"
    }
  ];

  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % experiences.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [experiences.length]);

  const currentExp = experiences[activeIdx];

  return (
    <section className="py-10 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-red-500 tracking-normal block mb-1">
              Infraestructura & Experiencias
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
              Instalaciones de Primer Nivel
            </h2>
          </div>

          <p className="text-neutral-400 text-xs sm:text-sm max-w-md">
            Espacios diseñados para ofrecer máxima calidad cinematográfica sin distracciones.
          </p>
        </div>

        {/* Category Navigation Pills */}
        <div className="flex flex-wrap gap-2 pt-1">
          {experiences.map((exp, idx) => {
            const isActive = idx === activeIdx;

            return (
              <button
                key={exp.id}
                onClick={() => setActiveIdx(idx)}
                className={`px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-red-600 text-white"
                    : "bg-neutral-900/80 text-neutral-400 hover:text-white hover:bg-neutral-800"
                }`}
              >
                {exp.title}
              </button>
            );
          })}
        </div>

        {/* Full-Bleed Showcase Card Container */}
        <div className="relative w-full h-[360px] sm:h-[400px] overflow-hidden bg-black flex flex-col justify-end p-6 sm:p-10 shadow-2xl">
          
          {/* Full Bleed Card Image with Clear Brightness */}
          <div className="absolute inset-0 z-0">
            <img
              src={currentExp.image}
              alt={currentExp.title}
              className="w-full h-full object-cover transition-all duration-1000 scale-105"
            />
            {/* Soft, Light Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/20 to-transparent w-full md:w-3/4" />
          </div>

          {/* Card Content Overlay */}
          <div className="relative z-10 max-w-2xl space-y-2">
            <span className="text-xs font-semibold text-neutral-300 tracking-normal block drop-shadow-sm">
              {currentExp.category}
            </span>

            <h3 className="text-xl sm:text-2xl font-bold font-heading text-white drop-shadow-md">
              {currentExp.title}
            </h3>

            <p className="text-neutral-100 text-xs sm:text-sm leading-relaxed max-w-xl font-normal line-clamp-2 drop-shadow-sm">
              {currentExp.description}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
