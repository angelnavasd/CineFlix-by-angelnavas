"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isLightStore = pathname === "/store";

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Inicio" },
    { href: "/store", label: "Tienda & Entradas" },
    { href: "/cartelera", label: "Cartelera" },
    { href: "/contacto", label: "Contacto" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? isLightStore
            ? "bg-white/95 backdrop-blur-md text-black shadow-sm"
            : "bg-black/90 backdrop-blur-md text-white shadow-sm"
          : isLightStore
          ? "bg-transparent text-black"
          : "bg-transparent text-white"
      }`}
    >
      {/* Inner Content matching standard section width max-w-7xl */}
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all duration-300 ${
          scrolled ? "h-12" : "h-16"
        }`}
      >
        {/* Written Logo: "Cineflix" in Bitcount Prop Single, solid white, text-2xl matching Footer */}
        <Link href="/" className="flex items-center">
          <span className="font-logo text-2xl tracking-normal text-white hover:opacity-90 transition-opacity">
            Cineflix
          </span>
        </Link>

        {/* Compact Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs font-semibold transition-colors py-1 ${
                  isActive
                    ? "text-red-500 font-bold"
                    : scrolled && isLightStore
                    ? "text-neutral-700 hover:text-black"
                    : "text-neutral-300 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Compact CTA Button */}
        <div className="hidden sm:flex items-center">
          <Link
            href="/store"
            className="px-3.5 py-1.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 transition-colors flex items-center gap-1.5"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Entradas
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`md:hidden p-1 ${scrolled && isLightStore ? "text-black" : "text-white"}`}
          aria-label="Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden px-4 py-3 space-y-2 shadow-xl ${
            isLightStore ? "bg-white text-black" : "bg-black text-white"
          }`}
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 text-xs font-semibold ${
                  isActive
                    ? "text-red-600 font-bold"
                    : isLightStore
                    ? "text-neutral-700"
                    : "text-neutral-300"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-2">
            <Link
              href="/store"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center px-4 py-2 text-xs font-bold text-white bg-red-600 flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Comprar Entradas
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
