'use client';
import { useState } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { label: "Accueil", href: "#hero" },
    { label: "À Propos", href: "#about" },
    { label: "Prestations", href: "#services" },
    { label: "Expérience", href: "#experience" },
    { label: "Projets", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="bg-white text-black sticky top-0 z-50 shadow-sm font-sans">
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        <div className="font-bold text-2xl tracking-wide">Liz Aho</div>

        {/* Desktop menu */}
        <ul className="hidden md:flex gap-4 lg:gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-5 py-2 rounded-full font-medium hover:bg-[var(--color-accent-light)] transition"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile menu icon */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-3xl focus:outline-none"
          aria-label="Menu"
        >
          {menuOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobile drawer menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-sm px-6 py-4">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block px-4 py-2 rounded-md font-medium hover:bg-[var(--color-accent-light)] transition"
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
