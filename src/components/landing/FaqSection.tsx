"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "¿Cómo funciona la selección y reserva de butacas online?",
      answer: "En nuestra tienda virtual puedes seleccionar la película, el horario, el complejo y el tipo de sala. En el flujo interactivo verás el esquema exacto de 200 asientos con disponibilidad en tiempo real para elegir tus lugares antes de abonar."
    },
    {
      question: "¿Puedo ingresar con alimentos no comprados en el cine?",
      answer: "Por disposiciones de mantenimiento e higiene de las salas, se permite el ingreso de alimentos y bebidas adquiridos dentro del complejo o productos de características equivalentes a la oferta del Candy Bar."
    },
    {
      question: "¿Qué diferencia existe entre las salas 3D, 4DX y VIP Premier?",
      answer: "Las salas 3D brindan proyección pasiva de alta definición. Las salas 4DX agregan movimiento sincronizado en las butacas y 21 efectos ambientales reales. La sala VIP Premier ofrece sillones de cuero reclinables de 180° con servicio a la butaca."
    },
    {
      question: "¿Qué sucede si no puedo asistir a la función reservada?",
      answer: "Puedes solicitar la reprogramación o devolución de tus entradas digitales con hasta 2 horas de anticipación a la función agendada desde la sección de contacto o boleterías del complejo."
    },
    {
      question: "¿Los niños pagan entrada a partir de qué edad?",
      answer: "Los niños abonan entrada general a partir de los 2 años cumplidos. Para menores de 2 años no ocupantes de asiento el acceso es libre."
    }
  ];

  return (
    <section className="py-10 bg-black text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        
        {/* Header */}
        <div className="space-y-1">
          <span className="text-xs font-bold text-red-500 tracking-normal block">
            Preguntas Frecuentes
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
            Centro de Información
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm">
            Respuestas claras a las inquietudes habituales sobre tu visita a Cineflix.
          </p>
        </div>

        {/* Clean Accordion */}
        <div className="space-y-2">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={faq.question}
                className="bg-neutral-950 transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-5 py-3.5 flex items-center justify-between text-left gap-4 cursor-pointer"
                >
                  <span className="font-bold text-xs sm:text-sm text-neutral-100 flex items-center gap-3">
                    <span className="text-xs font-extrabold text-red-500">0{idx + 1}.</span>
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-red-500" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <p className="px-5 pb-4 pt-1 text-xs text-neutral-300 leading-relaxed">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
