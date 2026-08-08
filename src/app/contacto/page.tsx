"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BRANCHES } from "@/data/branches";
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle, ShieldCheck } from "lucide-react";

export default function ContactoPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    branch: BRANCHES[0].name,
    subject: "Consulta General",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow pt-20 pb-12">
        
        {/* Contact Hero Header Container - Full Bleed with Dark Overlay */}
        <section className="relative w-full min-h-[260px] bg-black flex items-center mb-10 overflow-hidden border-b border-neutral-900">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1600&auto=format&fit=crop"
              alt="CineFlix Contact Cinema"
              className="w-full h-full object-cover filter brightness-[0.7] scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent w-full md:w-3/4" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-10 space-y-2">
            <span className="text-xs font-bold text-red-500 tracking-normal block flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-red-500" />
              Atención al Cliente & Boletería
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-white">
              Contacto & Soporte
            </h1>
            <p className="text-neutral-300 text-xs sm:text-sm max-w-xl leading-relaxed">
              Estamos a tu disposición para consultas de reservas, eventos corporativos, reprogramaciones y servicios VIP.
            </p>
          </div>
        </section>

        {/* Contact Content Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Direct Channels (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            
            <div className="space-y-1">
              <span className="text-xs font-bold text-red-500 uppercase tracking-normal block">
                Canales Directos
              </span>
              <h2 className="text-2xl font-bold font-heading text-white">
                Comunícate con Nosotros
              </h2>
              <p className="text-neutral-400 text-xs leading-relaxed">
                Elige el canal más conveniente según tu requerimiento.
              </p>
            </div>

            {/* Channels Cards */}
            <div className="space-y-2.5">
              
              <div className="p-3.5 bg-neutral-950 border border-neutral-800 flex items-start gap-3.5">
                <div className="p-2 bg-black border border-neutral-800 text-red-500 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-xs font-bold text-white uppercase tracking-normal font-heading">
                    Línea Directa de Boletería
                  </h3>
                  <p className="text-xs text-neutral-300 font-semibold">+54 11 0810-CINEFLIX (2463354)</p>
                  <p className="text-[11px] text-neutral-400">Atención telefónica de 10:00 a 23:00 hs.</p>
                </div>
              </div>

              <div className="p-3.5 bg-neutral-950 border border-neutral-800 flex items-start gap-3.5">
                <div className="p-2 bg-black border border-neutral-800 text-red-500 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-xs font-bold text-white uppercase tracking-normal font-heading">
                    Soporte Digital & Devoluciones
                  </h3>
                  <p className="text-xs text-neutral-300 font-semibold">soporte@cineflix.com</p>
                  <p className="text-[11px] text-neutral-400">Respuesta garantizada en menos de 2 horas.</p>
                </div>
              </div>

              <div className="p-3.5 bg-neutral-950 border border-neutral-800 flex items-start gap-3.5">
                <div className="p-2 bg-black border border-neutral-800 text-red-500 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-xs font-bold text-white uppercase tracking-normal font-heading">
                    Oficinas Centrales
                  </h3>
                  <p className="text-xs text-neutral-300">Av. Corrientes 1245, Piso 8 - CABA</p>
                  <p className="text-[11px] text-neutral-400">Atención corporativa y comercial.</p>
                </div>
              </div>

              <div className="p-3.5 bg-neutral-950 border border-neutral-800 flex items-start gap-3.5">
                <div className="p-2 bg-black border border-neutral-800 text-red-500 shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-xs font-bold text-white uppercase tracking-normal font-heading">
                    Garantía de Satisfacción
                  </h3>
                  <p className="text-[11px] text-neutral-400">
                    Cambio o reprogramación de función sin costo hasta 2hs antes de la proyección.
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Contact Form Card with Reduced Padding (7 cols) */}
          <div className="lg:col-span-7 bg-neutral-950 p-5 sm:p-6 border border-neutral-800 space-y-5">
            
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">
                Envíanos un Mensaje
              </h2>
              <p className="text-neutral-400 text-xs">
                Completa los datos a continuación y nuestro equipo se contactará contigo.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 bg-black border border-neutral-800 text-center space-y-3">
                <CheckCircle className="w-10 h-10 text-red-500 mx-auto" />
                <h3 className="text-base font-bold text-white font-heading">¡Mensaje Enviado con Éxito!</h3>
                <p className="text-xs text-neutral-300 max-w-md mx-auto">
                  Hemos recibido tu consulta sobre <span className="text-white font-semibold">{formData.subject}</span>. Te responderemos a <span className="text-red-400 font-semibold">{formData.email}</span> a la brevedad.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 transition-colors"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-neutral-300 font-semibold block mb-1">Nombre y Apellido *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Juan Pérez"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 bg-black border border-neutral-800 text-white placeholder-neutral-500 focus:outline-none focus:border-red-600 transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-neutral-300 font-semibold block mb-1">Correo Electrónico *</label>
                    <input
                      type="email"
                      required
                      placeholder="juan@ejemplo.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2 bg-black border border-neutral-800 text-white placeholder-neutral-500 focus:outline-none focus:border-red-600 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-neutral-300 font-semibold block mb-1">Sucursal / Complejo</label>
                    <select
                      value={formData.branch}
                      onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                      className="w-full px-3 py-2 bg-black border border-neutral-800 text-white focus:outline-none focus:border-red-600 transition-colors cursor-pointer"
                    >
                      {BRANCHES.map((b) => (
                        <option key={b.id} value={b.name} className="bg-black text-white">
                          {b.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-neutral-300 font-semibold block mb-1">Motivo de Consulta</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3 py-2 bg-black border border-neutral-800 text-white focus:outline-none focus:border-red-600 transition-colors cursor-pointer"
                    >
                      <option value="Consulta General" className="bg-black text-white">Consulta General</option>
                      <option value="Reprogramación de Entradas" className="bg-black text-white">Reprogramación de Entradas</option>
                      <option value="Eventos Corporativos / Salas VIP" className="bg-black text-white">Eventos Corporativos / Salas VIP</option>
                      <option value="Sugerencias o Reclamos" className="bg-black text-white">Sugerencias o Reclamos</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-neutral-300 font-semibold block mb-1">Mensaje *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Escribe tu mensaje detalladamente..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2 bg-black border border-neutral-800 text-white placeholder-neutral-500 focus:outline-none focus:border-red-600 transition-colors resize-none"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="px-5 py-2.5 font-bold text-xs text-white bg-red-600 hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Enviar Mensaje
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
