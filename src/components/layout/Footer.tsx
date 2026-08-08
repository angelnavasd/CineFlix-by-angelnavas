import Link from "next/link";
import { MapPin, Mail, Phone, Heart, Globe, Share2, Video, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-neutral-400 border-t border-neutral-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-neutral-900">
          
          {/* Brand Col with Real Logo: 'Cineflix' in Bitcount Prop Single, no icon */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center">
              <span className="font-logo text-2xl tracking-normal text-white">
                Cineflix
              </span>
            </Link>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              Vive el séptimo arte con tecnología de proyección IMAX 4K, salas 4DX con movimiento real, sonido inmersivo Dolby Atmos y servicio VIP directo a tu asiento.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <a href="#" className="w-8 h-8 bg-neutral-900 hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors" aria-label="Web">
                <Globe className="w-3.5 h-3.5" />
              </a>
              <a href="#" className="w-8 h-8 bg-neutral-900 hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors" aria-label="Redes">
                <Share2 className="w-3.5 h-3.5" />
              </a>
              <a href="#" className="w-8 h-8 bg-neutral-900 hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors" aria-label="Canal">
                <Video className="w-3.5 h-3.5" />
              </a>
              <a href="#" className="w-8 h-8 bg-neutral-900 hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors" aria-label="Comunidad">
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase font-heading tracking-normal">Navegación</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/" className="hover:text-red-500 transition-colors">Inicio</Link></li>
              <li><Link href="/store" className="hover:text-red-500 transition-colors">Tienda de Entradas</Link></li>
              <li><Link href="/cartelera" className="hover:text-red-500 transition-colors">Cartelera Completa</Link></li>
              <li><Link href="/contacto" className="hover:text-red-500 transition-colors">Sucursales y Contacto</Link></li>
            </ul>
          </div>

          {/* Formats & Tech */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase font-heading tracking-normal">Experiencias</h4>
            <ul className="space-y-2 text-xs">
              <li><span className="hover:text-red-500 cursor-pointer">Salas IMAX Laser 4K</span></li>
              <li><span className="hover:text-red-500 cursor-pointer">Salas 4DX E-Motion</span></li>
              <li><span className="hover:text-amber-400 cursor-pointer">Salas VIP Premier Lounge</span></li>
              <li><span className="hover:text-red-500 cursor-pointer">Dolby Atmos Surround</span></li>
            </ul>
          </div>

          {/* Contact info */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase font-heading tracking-normal">Atención al Cliente</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-red-600" />
                <span>+54 11 0810-CINEFLIX</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-red-600" />
                <span>soporte@cineflix.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-red-600" />
                <span>Casa Central: Av. Corrientes 1245</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} CineFlix Experience S.A. Todos los derechos reservados.</p>
          <p className="flex items-center gap-1">
            Diseñado con <Heart className="w-3.5 h-3.5 text-red-600 fill-red-600" /> para amantes del cine
          </p>
        </div>
      </div>
    </footer>
  );
}
