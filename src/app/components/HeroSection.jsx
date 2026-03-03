import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

export function HeroSection({ onEnrollClick }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Página de Introdução */}
      <section id="home" className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-center text-center">
            {/* Logo com transição de tamanho */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ 
                opacity: isScrolled ? 0 : 1,
                scale: 1,
                y: isScrolled ? -300 : 0
              }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="mb-8"
            >
              <div className="text-9xl md:text-[14rem] lg:text-[16rem] font-bold bg-gradient-to-r from-[#3b82f6] to-[#1e3a8a] bg-clip-text text-transparent leading-none">
                Lumo
              </div>
            </motion.div>

            {/* Subtítulo */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: isScrolled ? 0 : 1,
                y: 0
              }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl lg:text-5xl text-gray-700 font-light"
            >
              Invista com clareza e confiança
            </motion.p>
          </div>
        </div>
      </section>

      {/* Conteúdo principal - aparece ao rolar */}
      {isScrolled && (
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="pt-32 pb-12 bg-gray-50"
        >
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto py-12">
              {/* Logo acima do título */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="mb-8"
              >
                <div className="text-6xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-[#3b82f6] to-[#1e3a8a] bg-clip-text text-transparent leading-none">
                  Lumo
                </div>
              </motion.div>

              {/* Conteúdo */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
              >
                Democratizando o acesso aos investimentos
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg md:text-xl text-gray-600 mb-8"
              >
                Somos uma fintech brasileira que une educação, tecnologia e atendimento humano para transformar o comportamento financeiro das pessoas.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <button
                  onClick={onEnrollClick}
                  className="bg-[#3b82f6] text-white px-8 py-3 rounded-full hover:bg-[#2563eb] transition-colors text-lg"
                >
                  Começar Agora
                </button>
                <a href="#cursos">
                  <button className="border-2 border-[#3b82f6] text-[#3b82f6] px-8 py-3 rounded-full hover:bg-[#3b82f6] hover:text-white transition-colors text-lg">
                    Explorar Educação
                  </button>
                </a>
              </motion.div>
            </div>
          </div>
        </motion.section>
      )}
    </>
  );
}