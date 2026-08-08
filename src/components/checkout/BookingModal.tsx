"use client";

import { useState } from "react";
import { Movie, Showtime } from "@/data/movies";
import { Branch } from "@/data/branches";
import { generateSeatsForShowtime, Seat, ROWS, SEATS_PER_ROW } from "@/data/seats";
import { X, Check, Ticket, CreditCard, QrCode, AlertCircle, Minus, Plus } from "lucide-react";

interface BookingModalProps {
  movie: Movie;
  branch: Branch;
  showtime: Showtime;
  onClose: () => void;
}

export function BookingModal({ movie, branch, showtime, onClose }: BookingModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [ticketQuantity, setTicketQuantity] = useState<number>(2);
  const [seats, setSeats] = useState<Seat[]>(() => generateSeatsForShowtime(showtime.id));
  const [selectedSeatIds, setSelectedSeatIds] = useState<string[]>([]);
  
  // Customer Form State
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "qr">("card");
  const [cardNumber, setCardNumber] = useState("");
  const [formError, setFormError] = useState("");

  const totalPrice = selectedSeatIds.length * movie.price;

  const handleSeatClick = (seat: Seat) => {
    if (seat.status === "occupied") return;

    if (selectedSeatIds.includes(seat.id)) {
      setSelectedSeatIds((prev) => prev.filter((id) => id !== seat.id));
    } else {
      if (selectedSeatIds.length >= ticketQuantity) {
        const updated = [...selectedSeatIds.slice(1), seat.id];
        setSelectedSeatIds(updated);
      } else {
        setSelectedSeatIds((prev) => [...prev, seat.id]);
      }
    }
  };

  const handleQuantityChange = (newQty: number) => {
    setTicketQuantity(newQty);
    if (selectedSeatIds.length > newQty) {
      setSelectedSeatIds(selectedSeatIds.slice(0, newQty));
    }
  };

  const handleProceedToCheckout = () => {
    if (selectedSeatIds.length !== ticketQuantity) {
      setFormError(`Por favor selecciona ${ticketQuantity} asiento(s) en el esquema.`);
      return;
    }
    setFormError("");
    setStep(2);
  };

  const handleConfirmPurchase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerEmail) {
      setFormError("Por favor completa tu nombre y correo electrónico.");
      return;
    }
    setFormError("");
    setStep(3);
  };

  // Helper to calculate amphitheater curvature transform
  const getSeatCurvatureStyle = (seatNum: number) => {
    const offsetFromCenter = seatNum - 10.5; // Seat 10.5 is middle
    const translateY = Math.pow(offsetFromCenter, 2) * 0.12; // Parabolic curve
    const rotate = offsetFromCenter * 0.8; // Gentle angle rotation
    return {
      transform: `translateY(${translateY}px) rotate(${rotate}deg)`,
    };
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white text-black border border-neutral-200 my-auto shadow-2xl overflow-hidden">
        
        {/* Top Header */}
        <div className="bg-black text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-red-600 flex items-center justify-center text-white font-bold shrink-0">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold font-heading text-base">{movie.title}</h3>
              <p className="text-xs text-neutral-300">
                {branch.shortName} • {showtime.format} • {showtime.lang} • <span className="text-red-500 font-bold">{showtime.time} hs</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Improved Sleek Multi-Step Header Indicator */}
        <div className="bg-neutral-950 text-white border-b border-neutral-800 px-6 py-3.5">
          <div className="flex items-center justify-between max-w-2xl mx-auto text-xs font-bold">
            
            {/* Step 1 */}
            <div className={`flex items-center gap-2.5 ${step >= 1 ? "text-white" : "text-neutral-500"}`}>
              <div className={`w-6 h-6 flex items-center justify-center font-extrabold text-[11px] ${step >= 1 ? "bg-red-600 text-white" : "bg-neutral-800 text-neutral-400"}`}>
                01
              </div>
              <span className="font-heading tracking-normal">Entradas & Butacas</span>
            </div>

            <div className={`flex-1 h-0.5 mx-4 ${step >= 2 ? "bg-red-600" : "bg-neutral-800"}`} />

            {/* Step 2 */}
            <div className={`flex items-center gap-2.5 ${step >= 2 ? "text-white" : "text-neutral-500"}`}>
              <div className={`w-6 h-6 flex items-center justify-center font-extrabold text-[11px] ${step >= 2 ? "bg-red-600 text-white" : "bg-neutral-800 text-neutral-400"}`}>
                02
              </div>
              <span className="font-heading tracking-normal">Datos & Pago</span>
            </div>

            <div className={`flex-1 h-0.5 mx-4 ${step === 3 ? "bg-red-600" : "bg-neutral-800"}`} />

            {/* Step 3 */}
            <div className={`flex items-center gap-2.5 ${step === 3 ? "text-white" : "text-neutral-500"}`}>
              <div className={`w-6 h-6 flex items-center justify-center font-extrabold text-[11px] ${step === 3 ? "bg-red-600 text-white" : "bg-neutral-800 text-neutral-400"}`}>
                03
              </div>
              <span className="font-heading tracking-normal">Ticket Digital</span>
            </div>

          </div>
        </div>

        {/* STEP 1: SEAT SELECTION & TICKET COUNT */}
        {step === 1 && (
          <div className="p-6 space-y-6 max-h-[78vh] overflow-y-auto">
            
            {/* Incremental / Decremental Ticket Quantity Selector */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-neutral-50 border border-neutral-200">
              <div>
                <h4 className="font-bold text-black text-xs font-heading">Cantidad de Entradas</h4>
                <p className="text-xs text-neutral-500">$ {movie.price.toLocaleString("es-AR")} por ticket</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-neutral-700">Entradas:</span>
                <div className="flex items-center border border-neutral-300 bg-white shadow-sm">
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(Math.max(1, ticketQuantity - 1))}
                    disabled={ticketQuantity <= 1}
                    className="w-9 h-9 font-extrabold text-sm flex items-center justify-center bg-neutral-100 hover:bg-neutral-200 border-r border-neutral-300 disabled:opacity-40 transition-colors cursor-pointer"
                    aria-label="Restar entrada"
                  >
                    <Minus className="w-3.5 h-3.5 text-black" />
                  </button>

                  <div className="w-12 text-center font-extrabold text-sm text-black font-heading">
                    {ticketQuantity}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleQuantityChange(Math.min(10, ticketQuantity + 1))}
                    disabled={ticketQuantity >= 10}
                    className="w-9 h-9 font-extrabold text-sm flex items-center justify-center bg-neutral-100 hover:bg-neutral-200 border-l border-neutral-300 disabled:opacity-40 transition-colors cursor-pointer"
                    aria-label="Sumar entrada"
                  >
                    <Plus className="w-3.5 h-3.5 text-black" />
                  </button>
                </div>
              </div>
            </div>

            {/* Curved Screen Projection Graphic */}
            <div className="space-y-2 text-center pt-1">
              <div className="w-4/5 mx-auto h-3 bg-gradient-to-r from-red-700 via-red-600 to-red-700 rounded-b-[50%] shadow-md flex items-center justify-center">
                <span className="text-[10px] font-extrabold text-white tracking-normal drop-shadow-sm">PANTALLA DE PROYECCIÓN CURVA</span>
              </div>
              <p className="text-[11px] text-neutral-400">Salas Divididas en Zonas: Lateral Izq (1-4), Zona Central (5-16), Lateral Der (17-20)</p>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-neutral-600 py-1">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-white border border-neutral-400" />
                <span>Disponible</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-600 text-white flex items-center justify-center text-[10px] font-bold">✓</div>
                <span>Seleccionada</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-neutral-800 opacity-40" />
                <span>Ocupada</span>
              </div>
            </div>

            {/* 200 SEATS INTERACTIVE MATRIX SCHEME (Curved Layout with 3 Separated Zones) */}
            <div className="w-full overflow-x-auto pb-8 pt-4">
              <div className="min-w-[720px] mx-auto space-y-3">
                
                {/* Zone Labels Header */}
                <div className="flex items-center text-center text-[10px] font-extrabold text-neutral-400 uppercase tracking-normal pb-1">
                  <div className="w-8 shrink-0">Fila</div>
                  <div className="flex-1 flex justify-around">
                    <span className="text-neutral-500">Zona Izquierda</span>
                    <span className="text-red-600 font-bold">Zona Central</span>
                    <span className="text-neutral-500">Zona Derecha</span>
                  </div>
                </div>

                {/* Rows A to J with Curved Seating & Zone Gaps */}
                {ROWS.map((rowLabel) => {
                  const rowSeats = seats.filter((s) => s.row === rowLabel);
                  const leftZone = rowSeats.slice(0, 4);    // Seats 1-4
                  const centerZone = rowSeats.slice(4, 16); // Seats 5-16
                  const rightZone = rowSeats.slice(16, 20);  // Seats 17-20

                  return (
                    <div key={rowLabel} className="flex items-center gap-2 py-0.5">
                      {/* Row Label */}
                      <div className="w-8 shrink-0 font-bold text-xs text-red-600 text-center font-heading">
                        {rowLabel}
                      </div>

                      {/* Seats Row Grid with Zone Gaps */}
                      <div className="flex-1 flex items-center justify-center gap-4">
                        
                        {/* Left Zone (1-4) */}
                        <div className="flex gap-1">
                          {leftZone.map((seat) => {
                            const isSelected = selectedSeatIds.includes(seat.id);
                            const isOccupied = seat.status === "occupied";
                            const curveStyle = getSeatCurvatureStyle(seat.number);

                            return (
                              <button
                                key={seat.id}
                                disabled={isOccupied}
                                onClick={() => handleSeatClick(seat)}
                                style={curveStyle}
                                title={`Butaca ${seat.id} (Zona Izquierda)`}
                                className={`w-6 h-6 flex items-center justify-center text-[9px] font-bold transition-all cursor-pointer ${
                                  isOccupied
                                    ? "bg-neutral-800 text-neutral-500 opacity-40 cursor-not-allowed"
                                    : isSelected
                                    ? "bg-red-600 text-white shadow-md scale-110"
                                    : "bg-white text-neutral-800 border border-neutral-300 hover:bg-neutral-200"
                                }`}
                              >
                                <span>{seat.number}</span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Center Zone (5-16) - Clean Without Background Box */}
                        <div className="flex gap-1">
                          {centerZone.map((seat) => {
                            const isSelected = selectedSeatIds.includes(seat.id);
                            const isOccupied = seat.status === "occupied";
                            const curveStyle = getSeatCurvatureStyle(seat.number);

                            return (
                              <button
                                key={seat.id}
                                disabled={isOccupied}
                                onClick={() => handleSeatClick(seat)}
                                style={curveStyle}
                                title={`Butaca ${seat.id} (Zona Central)`}
                                className={`w-6 h-6 flex items-center justify-center text-[9px] font-bold transition-all cursor-pointer ${
                                  isOccupied
                                    ? "bg-neutral-800 text-neutral-500 opacity-40 cursor-not-allowed"
                                    : isSelected
                                    ? "bg-red-600 text-white shadow-md scale-110"
                                    : "bg-white text-neutral-800 border border-neutral-300 hover:bg-red-50 hover:border-red-400"
                                }`}
                              >
                                <span>{seat.number}</span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Right Zone (17-20) */}
                        <div className="flex gap-1">
                          {rightZone.map((seat) => {
                            const isSelected = selectedSeatIds.includes(seat.id);
                            const isOccupied = seat.status === "occupied";
                            const curveStyle = getSeatCurvatureStyle(seat.number);

                            return (
                              <button
                                key={seat.id}
                                disabled={isOccupied}
                                onClick={() => handleSeatClick(seat)}
                                style={curveStyle}
                                title={`Butaca ${seat.id} (Zona Derecha)`}
                                className={`w-6 h-6 flex items-center justify-center text-[9px] font-bold transition-all cursor-pointer ${
                                  isOccupied
                                    ? "bg-neutral-800 text-neutral-500 opacity-40 cursor-not-allowed"
                                    : isSelected
                                    ? "bg-red-600 text-white shadow-md scale-110"
                                    : "bg-white text-neutral-800 border border-neutral-300 hover:bg-neutral-200"
                                }`}
                              >
                                <span>{seat.number}</span>
                              </button>
                            );
                          })}
                        </div>

                      </div>

                    </div>
                  );
                })}
              </div>
            </div>

            {/* Error Message */}
            {formError && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {formError}
              </div>
            )}

            {/* Selection Summary Footer */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-black text-white">
              <div>
                <div className="text-xs text-neutral-400">Butacas Seleccionadas:</div>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {selectedSeatIds.length > 0 ? (
                    selectedSeatIds.map((id) => (
                      <span key={id} className="px-2 py-0.5 bg-red-600 text-white text-xs font-bold">
                        {id}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-neutral-500 italic">Sin selección</span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="text-[10px] text-neutral-400">Total</div>
                  <div className="text-xl font-bold text-white">$ {totalPrice.toLocaleString("es-AR")}</div>
                </div>

                <button
                  onClick={handleProceedToCheckout}
                  disabled={selectedSeatIds.length === 0}
                  className="px-6 py-3 font-bold text-xs text-white bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  Continuar al Pago
                </button>
              </div>
            </div>

          </div>
        )}

        {/* STEP 2: CHECKOUT SUMMARY */}
        {step === 2 && (
          <form onSubmit={handleConfirmPurchase} className="p-6 space-y-6 max-h-[78vh] overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Order Summary */}
              <div className="md:col-span-5 bg-neutral-50 p-5 border border-neutral-200 space-y-4">
                <h4 className="font-bold text-black text-xs font-heading border-b border-neutral-200 pb-2">Resumen de Compra</h4>
                
                <div className="flex gap-3">
                  <img src={movie.poster} alt={movie.title} className="w-16 h-24 object-cover" />
                  <div className="space-y-1 text-xs text-neutral-600">
                    <h5 className="font-bold text-black text-sm font-heading">{movie.title}</h5>
                    <p><span className="font-semibold">Complejo:</span> {branch.name}</p>
                    <p><span className="font-semibold">Formato:</span> {showtime.format} ({showtime.lang})</p>
                    <p><span className="font-semibold">Horario:</span> {showtime.time} hs</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-neutral-200 space-y-2 text-xs">
                  <div className="flex justify-between text-neutral-600">
                    <span>Butacas ({selectedSeatIds.length}):</span>
                    <span className="font-bold text-black">{selectedSeatIds.join(", ")}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-black pt-2 border-t border-neutral-200">
                    <span>Total General:</span>
                    <span className="text-red-600">$ {totalPrice.toLocaleString("es-AR")}</span>
                  </div>
                </div>
              </div>

              {/* Form & Payment */}
              <div className="md:col-span-7 space-y-4">
                <h4 className="font-bold text-black text-xs font-heading">Datos del Cliente</h4>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-neutral-700 font-semibold mb-1">Nombre Completo *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Juan Pérez"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-3 py-2 border border-neutral-300 focus:outline-none focus:border-red-600"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-700 font-semibold mb-1">Correo Electrónico *</label>
                    <input
                      type="email"
                      required
                      placeholder="juan@ejemplo.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full px-3 py-2 border border-neutral-300 focus:outline-none focus:border-red-600"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-700 font-semibold mb-1">Teléfono Móvil</label>
                    <input
                      type="tel"
                      placeholder="+54 11 1234-5678"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full px-3 py-2 border border-neutral-300 focus:outline-none focus:border-red-600"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <label className="block text-xs font-semibold text-neutral-700 mb-2">Método de Pago</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("card")}
                      className={`p-3 border text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                        paymentMethod === "card"
                          ? "bg-black text-white border-black"
                          : "bg-white border-neutral-300 text-neutral-700"
                      }`}
                    >
                      <CreditCard className="w-4 h-4" />
                      Tarjeta
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod("qr")}
                      className={`p-3 border text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                        paymentMethod === "qr"
                          ? "bg-black text-white border-black"
                          : "bg-white border-neutral-300 text-neutral-700"
                      }`}
                    >
                      <QrCode className="w-4 h-4" />
                      Código QR
                    </button>
                  </div>
                </div>

                {paymentMethod === "card" ? (
                  <div className="space-y-3 p-3 bg-neutral-50 border border-neutral-200">
                    <input
                      type="text"
                      placeholder="Número de Tarjeta (Simulado: 4500 0000 0000 0000)"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-neutral-300 bg-white focus:outline-none focus:border-red-600"
                    />
                  </div>
                ) : (
                  <div className="p-4 bg-neutral-100 border border-neutral-200 text-center space-y-2">
                    <QrCode className="w-10 h-10 text-black mx-auto" />
                    <p className="text-xs text-neutral-700">Se generará el QR para abonar en tu billetera digital.</p>
                  </div>
                )}

                {formError && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                    {formError}
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-4 py-2 text-xs font-bold text-neutral-600 hover:bg-neutral-100 cursor-pointer"
                  >
                    ← Volver a Butacas
                  </button>

                  <button
                    type="submit"
                    className="px-6 py-3 font-bold text-xs text-white bg-red-600 hover:bg-red-700 transition-colors cursor-pointer"
                  >
                    Confirmar y Pagar
                  </button>
                </div>

              </div>

            </div>
          </form>
        )}

        {/* STEP 3: DIGITAL TICKET CONFIRMATION */}
        {step === 3 && (
          <div className="p-8 text-center space-y-6 max-h-[78vh] overflow-y-auto">
            <div className="w-14 h-14 bg-black text-white flex items-center justify-center mx-auto">
              <Check className="w-7 h-7 stroke-[3]" />
            </div>

            <div>
              <h3 className="text-2xl font-bold font-heading text-black">¡Compra Confirmada!</h3>
              <p className="text-xs text-neutral-600 mt-1">Enviamos los pases digitales a <span className="font-bold text-black">{customerEmail}</span>.</p>
            </div>

            <div className="max-w-md mx-auto bg-black text-white p-6 text-left space-y-4 border border-neutral-800">
              <div className="flex justify-between items-center border-b border-neutral-800 pb-3">
                <span className="text-xs font-bold text-red-500 font-heading">CineFlix Pase Digital</span>
                <span className="text-[10px] bg-red-600 text-white px-2 py-0.5 font-bold">APROBADO</span>
              </div>

              <div>
                <h4 className="text-lg font-bold font-heading text-white">{movie.title}</h4>
                <p className="text-xs text-neutral-400">{branch.name}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs bg-neutral-900 p-3 border border-neutral-800">
                <div>
                  <span className="text-neutral-500 block text-[10px]">Función</span>
                  <span className="font-semibold">{showtime.time} hs ({showtime.format})</span>
                </div>
                <div>
                  <span className="text-neutral-500 block text-[10px]">Butacas</span>
                  <span className="font-bold text-red-500">{selectedSeatIds.join(", ")}</span>
                </div>
                <div>
                  <span className="text-neutral-500 block text-[10px]">Titular</span>
                  <span className="font-semibold">{customerName}</span>
                </div>
                <div>
                  <span className="text-neutral-500 block text-[10px]">Total</span>
                  <span className="font-bold text-white">$ {totalPrice.toLocaleString("es-AR")}</span>
                </div>
              </div>

              <div className="bg-white p-3 text-black flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-semibold text-neutral-500 block">Código Reserva</span>
                  <span className="font-mono text-xs font-bold">CFX-{Math.floor(100000 + Math.random() * 900000)}</span>
                </div>
                <QrCode className="w-12 h-12 text-black" />
              </div>
            </div>

            <div className="pt-4 flex justify-center">
              <button
                onClick={onClose}
                className="px-8 py-3 font-bold text-xs text-white bg-black hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                Finalizar y Volver
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
