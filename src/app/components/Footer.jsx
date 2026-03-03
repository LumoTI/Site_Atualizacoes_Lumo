import { Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';

export function Footer({ onPrivacyClick }) {
  return (
    <footer className="bg-[#1e3a8a] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="text-3xl font-bold text-white mb-4">
              Lumo
            </div>
            <p className="text-blue-200 mb-4">
              Fintech brasileira que democratiza o acesso aos investimentos por meio de educação, tecnologia e atendimento humano.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/lumo.fintech?igsh=ZG04eXE5Y3Z1anNt"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Cursos */}
          <div>
            <h3 className="font-bold text-lg mb-4">Educação</h3>
            <ul className="space-y-2 text-blue-200">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Gestão Financeira
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Tipos de Investimentos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Bolsa de Valores
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Renda Fixa
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Consultoria de Investimentos
                </a>
              </li>
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h3 className="font-bold text-lg mb-4">Empresa</h3>
            <ul className="space-y-2 text-blue-200">
              <li>
                <a href="#sobre" className="hover:text-white transition-colors">
                  Sobre a Lumo
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Depoimentos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Carreiras
                </a>
              </li>
            </ul>
          </div>

          {/* Suporte */}
          <div>
            <h3 className="font-bold text-lg mb-4">Suporte</h3>
            <ul className="space-y-2 text-blue-200">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Central de Ajuda
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <button
                  onClick={onPrivacyClick}
                  className="hover:text-white transition-colors text-left"
                >
                  Termos de Uso e Política de Privacidade
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-blue-200">
          <p>© 2026 Lumo Fintech. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}