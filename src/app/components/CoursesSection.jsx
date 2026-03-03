import { BookOpen, TrendingUp, PieChart, DollarSign, Target, Brain } from 'lucide-react';
import { ScrollAnimationWrapper } from './ScrollAnimationWrapper';

const courses = [
  {
    id: 'gestao-financeira',
    icon: DollarSign,
    title: 'Gestão Financeira Básica',
    description: 'Aprenda os fundamentos essenciais para organizar suas finanças pessoais e alcançar seus objetivos.',
    duration: '4 semanas',
    level: 'Iniciante'
  },
  {
    id: 'tipos-investimentos',
    icon: PieChart,
    title: 'Tipos de Investimentos',
    description: 'Conheça as diferentes modalidades de investimento e suas características principais.',
    duration: '3 semanas',
    level: 'Iniciante'
  },
  {
    id: 'bolsa-valores',
    icon: TrendingUp,
    title: 'Introdução à Bolsa de Valores',
    description: 'Entenda como funciona o mercado de ações e como começar a investir na bolsa.',
    duration: '5 semanas',
    level: 'Iniciante'
  },
  {
    id: 'renda-fixa',
    icon: BookOpen,
    title: 'Renda Fixa na Prática',
    description: 'Domine os investimentos em renda fixa e aprenda a montar uma carteira sólida.',
    duration: '4 semanas',
    level: 'Iniciante'
  },
  {
    id: 'capital-limitado',
    icon: Target,
    title: 'Investimento com Capital Limitado',
    description: 'Descubra estratégias para começar a investir mesmo com pouco dinheiro.',
    duration: '3 semanas',
    level: 'Iniciante'
  },
  {
    id: 'mentalidade',
    icon: Brain,
    title: 'Mentalidade do Investidor',
    description: 'Desenvolva a psicologia necessária para tomar decisões financeiras inteligentes.',
    duration: '4 semanas',
    level: 'Iniciante'
  }
];

export function CoursesSection({ onCourseClick, onSeeAllClick }) {
  return (
    <section id="cursos" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <ScrollAnimationWrapper className="text-center mb-12">
          <span className="inline-block bg-blue-100 text-[#3b82f6] px-4 py-1.5 rounded-full text-sm mb-4" style={{ fontWeight: 600 }}>
            Educação Financeira
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Aprenda antes de investir
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Disponibilizamos conteúdo educacional gratuito para que você invista com conhecimento, segurança e confiança
          </p>
        </ScrollAnimationWrapper>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {courses.map((course, index) => {
            const Icon = course.icon;
            return (
              <ScrollAnimationWrapper key={index} delay={index * 0.1}>
                <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 h-full flex flex-col">
                  <div className="bg-[#3b82f6] w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 mb-4 flex-grow">
                    {course.description}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#3b82f6]"></span>
                      {course.duration}
                    </span>
                    <span className="bg-blue-100 text-[#3b82f6] px-3 py-1 rounded-full">
                      {course.level}
                    </span>
                  </div>
                  <button
                    onClick={() => onCourseClick?.(course.id)}
                    className="w-full bg-white border-2 border-[#3b82f6] text-[#3b82f6] py-2 rounded-lg hover:bg-[#3b82f6] hover:text-white transition-colors"
                    aria-label={`Saiba mais sobre ${course.title}`}
                  >
                    Saiba Mais
                  </button>
                </div>
              </ScrollAnimationWrapper>
            );
          })}
        </div>

        <ScrollAnimationWrapper className="text-center mt-12">
          <button
            onClick={onSeeAllClick}
            className="bg-[#3b82f6] text-white px-10 py-3 rounded-full hover:bg-[#2563eb] transition-colors inline-flex items-center gap-2"
            style={{ fontWeight: 600 }}
          >
            Ver todos os cursos →
          </button>
        </ScrollAnimationWrapper>
      </div>
    </section>
  );
}