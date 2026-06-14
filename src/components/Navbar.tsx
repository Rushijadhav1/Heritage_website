import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Crown } from 'lucide-react';

const Navbar: React.FC = () => {

  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/collections', label: 'Collections' },
    { path: '/services', label: 'Services' },
    { path: '/contact', label: 'Contact' },
  ];

  return (

    <header className="fixed top-0 left-0 w-full z-50">

      {/* Blur Background */}
      <div className="absolute inset-0 bg-white/70 backdrop-blur-xl border-b border-white/30 shadow-lg"></div>

      <div className="relative px-[7%] h-[90px] flex items-center justify-between">

        {/* LOGO */}
        <Link
          to="/"
          className="group flex items-center gap-3"
        >

         

          <div>

            <h1
              className="text-2xl md:text-3xl text-charcoal tracking-wide leading-none"
              style={{ fontFamily: "'Prata', serif" }}
            >
              Maharashtra
            </h1>

            <p className="text-[11px] uppercase tracking-[4px] text-primary mt-1">
              Heritage
            </p>
          </div>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-10">

          {navLinks.map((link) => {

            const active = location.pathname === link.path;

            return (
              <Link
                key={link.path}
                to={link.path}
                className={`relative text-[14px] uppercase tracking-[2px] font-medium transition-all duration-300
                ${active ? 'text-primary' : 'text-gray-700 hover:text-primary'}
                `}
              >

                {link.label}

                {/* Underline */}
                <span
                  className={`
                    absolute left-0 -bottom-2 h-[2px] bg-gradient-to-r from-amber-500 to-yellow-700 transition-all duration-300
                    ${active ? 'w-full' : 'w-0 group-hover:w-full'}
                  `}
                ></span>
              </Link>
            );
          })}

        </nav>

        {/* CONTACT BUTTON */}
        <div className="hidden md:block">

          <Link
            to="/contact"
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-700 text-white font-semibold shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-300"
          >
            Explore
          </Link>
        </div>

        {/* MOBILE BUTTON */}
        <button
          className="md:hidden w-11 h-11 rounded-xl bg-white shadow-md flex items-center justify-center"
          onClick={() => setMenuOpen(!menuOpen)}
        >

          {menuOpen ? (
            <X size={24} className="text-charcoal" />
          ) : (
            <Menu size={24} className="text-charcoal" />
          )}

        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`
          md:hidden absolute top-[90px] left-0 w-full bg-white/95 backdrop-blur-xl shadow-2xl border-t border-gray-100 transition-all duration-500 overflow-hidden
          ${menuOpen ? 'max-h-[500px] py-8' : 'max-h-0'}
        `}
      >

        <div className="px-[8%] flex flex-col gap-6">

          {navLinks.map((link) => {

            const active = location.pathname === link.path;

            return (

              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={`
                  text-lg uppercase tracking-[2px] transition-all duration-300
                  ${active ? 'text-primary font-semibold' : 'text-gray-700'}
                `}
              >

                {link.label}

              </Link>
            );
          })}

          {/* Mobile CTA */}
          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-4 text-center px-6 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-700 text-white font-semibold shadow-lg"
          >
            Explore Heritage
          </Link>

        </div>
      </div>
    </header>
  );
};

export default Navbar;