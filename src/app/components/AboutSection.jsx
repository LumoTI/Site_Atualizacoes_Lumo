import { Eye, Target, Heart, Lightbulb, Users, ShieldCheck, Sparkles } from 'lucide-react';
import { ScrollAnimationWrapper } from './ScrollAnimationWrapper';

const values = [
  {
    icon: ShieldCheck,
    label: 'Ética',
    description: 'Agimos com integridade e responsabilidade em cada decisão, construindo relações de confiança duradouras.',
    color: 'bg-blue-50 text-[#3b82f6]',
  },
  {
    icon: Lightbulb,
    label: 'Inovação',
    description: 'Usamos tecnologia de ponta para simplificar o acesso ao mercado financeiro e criar novas possibilidades.',
    color: 'bg-indigo-50 text-indigo-600',
  },
  {
    icon: Users,
    label: 'Inclusão Financeira',
    description: 'Acreditamos que investir é um direito de todos. Nossa missão é remover barreiras e democratizar o acesso.',
    color: 'bg-sky-50 text-sky-600',
  },
  {
    icon: Eye,
    label: 'Transparência',
    description: 'Comunicamos de forma clara, honesta e acessível — sem letras miúdas, sem jargões desnecessários.',
    color: 'bg-cyan-50 text-cyan-600',
  },
  {
    icon: Heart,
    label: 'Valorização das Pessoas',
    description: 'Nosso maior ativo são as pessoas — clientes, colaboradores e parceiros que constroem a Lumo conosco.',
    color: 'bg-violet-50 text-violet-600',
  },
];

export function AboutSection() {
  return (
    <section id="sobre" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">

        {/* Título da seção */}
        <ScrollAnimationWrapper className="text-center mb-16">
          <span className="inline-block bg-blue-100 text-[#3b82f6] px-4 py-1.5 rounded-full text-sm mb-4" style={{ fontWeight: 600 }}>
            Quem somos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Sobre a Lumo
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Somos uma <strong>fintech brasileira</strong> focada em democratizar e simplificar o acesso aos investimentos por meio da <strong>educação</strong>, da <strong>tecnologia</strong> e do <strong>atendimento humano</strong>.
          </p>
        </ScrollAnimationWrapper>

        {/* Missão e Visão */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <ScrollAnimationWrapper direction="left">
            <div className="bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6] rounded-2xl p-8 text-white h-full">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-5">
                <Target size={26} className="text-white" />
              </div>
              <h3 className="text-white mb-3" style={{ fontSize: '1.375rem', fontWeight: 700 }}>Nossa Missão</h3>
              <p className="text-blue-100" style={{ fontSize: '1.05rem', lineHeight: '1.7' }}>
                Transformar o comportamento financeiro da população através de <strong className="text-white">educação</strong>, <strong className="text-white">tecnologia</strong> e <strong className="text-white">atendimento humano</strong>.
              </p>
            </div>
          </ScrollAnimationWrapper>

          <ScrollAnimationWrapper direction="right">
            <div className="bg-white rounded-2xl p-8 shadow-md border border-gray-100 h-full">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-5">
                <Sparkles size={26} className="text-[#3b82f6]" />
              </div>
              <h3 className="text-gray-900 mb-3" style={{ fontSize: '1.375rem', fontWeight: 700 }}>Nossa Visão</h3>
              <p className="text-gray-600" style={{ fontSize: '1.05rem', lineHeight: '1.7' }}>
                Ser <strong>referência nacional</strong> em educação financeira e consultoria de investimentos, tornando a liberdade financeira acessível a cada brasileiro.
              </p>
            </div>
          </ScrollAnimationWrapper>
        </div>

        {/* Valores */}
        <ScrollAnimationWrapper className="text-center mb-10">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Nossos Valores</h3>
          <p className="text-gray-500">Os princípios que guiam cada decisão da Lumo</p>
        </ScrollAnimationWrapper>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <ScrollAnimationWrapper key={i} delay={i * 0.08}>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow h-full flex flex-col items-center text-center">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${v.color}`}>
                    <Icon size={24} />
                  </div>
                  <h4 className="text-gray-900 mb-2" style={{ fontWeight: 700, fontSize: '1rem' }}>{v.label}</h4>
                  <p className="text-gray-500 text-sm" style={{ lineHeight: '1.6' }}>{v.description}</p>
                </div>
              </ScrollAnimationWrapper>
            );
          })}
        </div>

      </div>
    </section>
  );
}
