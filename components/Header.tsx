
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'Avis', href: '#avis' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className={`text-2xl font-serif tracking-widest uppercase ${scrolled ? 'text-gray-900' : 'text-gray-800 md:text-white'}`}>
              Altitude 500
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors ${scrolled ? 'text-gray-600 hover:text-sage' : 'text-gray-800 md:text-white/90 md:hover:text-white'}`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="tel:+33671677610" 
              className={`flex items-center space-x-2 px-6 py-2 rounded-full border transition-all ${scrolled ? 'border-sage text-sage hover:bg-sage hover:text-white' : 'border-white/40 text-white hover:bg-white hover:text-gray-900'}`}
            >
              <Phone size={16} />
              <span className="text-sm font-semibold">Réserver</span>
            </a>
          </nav>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-gray-800">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-white z-40 transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden`}>
        <div className="flex flex-col items-center justify-center h-full space-y-8 p-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-2xl font-serif text-gray-800 hover:text-sage"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="tel:+33671677610" 
            className="flex items-center space-x-3 px-8 py-4 bg-sage text-white rounded-full shadow-lg"
          >
            <Phone size={20} />
            <span className="font-bold">+33 6 71 67 76 10</span>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
