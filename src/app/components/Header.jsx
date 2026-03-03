import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export function Header({ onEnrollClick, onLoginClick, onCoursesClick, onInvestmentTypesClick, onServicesClick }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Muda o layout quando rolar mais de 100px
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="bg-white shadow-sm fixed w-full top-0 z-50 transition-all duration-300">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo - aparece ao rolar com animação */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ 
              opacity: isScrolled ? 1 : 0,
              x: isScrolled ? 0 : -50
            }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="flex items-center"
          >
            <a href="#home" className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#3b82f6] to-[#1e3a8a] bg-clip-text text-transparent">
              Lumo
            </a>
          </motion.div>

          {/* Desktop Navigation - aparece ao rolar */}
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: isScrolled ? 1 : 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden md:flex items-center gap-8"
          >
            <a href="#home" className="text-gray-700 hover:text-[#3b82f6] transition-colors">
              Início
            </a>
            <button onClick={onInvestmentTypesClick} className="text-gray-700 hover:text-[#3b82f6] transition-colors">
              Tipos de Investimentos
            </button>
            <button onClick={onCoursesClick} className="text-gray-700 hover:text-[#3b82f6] transition-colors">
              Cursos
            </button>
            <button onClick={onServicesClick} className="text-gray-700 hover:text-[#3b82f6] transition-colors">
              Soluções
            </button>
            <a href="#sobre" className="text-gray-700 hover:text-[#3b82f6] transition-colors">
              Sobre
            </a>
            <a href="#contato" className="text-gray-700 hover:text-[#3b82f6] transition-colors">
              Contato
            </a>
            <button
              onClick={onLoginClick}
              className="border-2 border-[#3b82f6] text-[#3b82f6] px-6 py-2 rounded-full hover:bg-[#3b82f6] hover:text-white transition-colors"
            >
              Login
            </button>
            <button
              onClick={onEnrollClick}
              className="bg-[#3b82f6] text-white px-6 py-2 rounded-full hover:bg-[#2563eb] transition-colors"
            >
              Inscreva-se
            </button>
          </motion.nav>

          {/* Mobile Menu Button - aparece ao rolar */}
          {isScrolled && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="md:hidden text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menu de navegação"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          )}
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && isScrolled && (
        <div className="md:hidden bg-white border-t">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <a
              href="#home"
              className="text-gray-700 hover:text-[#3b82f6] transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Início
            </a>
            <button
              onClick={() => {
                setIsMenuOpen(false);
                onInvestmentTypesClick?.();
              }}
              className="text-gray-700 hover:text-[#3b82f6] transition-colors py-2"
            >
              Tipos de Investimentos
            </button>
            <button
              onClick={() => {
                setIsMenuOpen(false);
                onCoursesClick?.();
              }}
              className="text-gray-700 hover:text-[#3b82f6] transition-colors py-2"
            >
              Cursos
            </button>
            <button
              onClick={() => {
                setIsMenuOpen(false);
                onServicesClick?.();
              }}
              className="text-gray-700 hover:text-[#3b82f6] transition-colors py-2"
            >
              Soluções
            </button>
            <a
              href="#sobre"
              className="text-gray-700 hover:text-[#3b82f6] transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Sobre
            </a>
            <a
              href="#contato"
              className="text-gray-700 hover:text-[#3b82f6] transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Contato
            </a>
            <button
              onClick={() => {
                setIsMenuOpen(false);
                onLoginClick?.();
              }}
              className="border-2 border-[#3b82f6] text-[#3b82f6] px-6 py-2 rounded-full hover:bg-[#3b82f6] hover:text-white transition-colors"
            >
              Login
            </button>
            <button
              onClick={() => {
                setIsMenuOpen(false);
                onEnrollClick?.();
              }}
              className="bg-[#3b82f6] text-white px-6 py-2 rounded-full hover:bg-[#2563eb] transition-colors"
            >
              Inscreva-se
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}