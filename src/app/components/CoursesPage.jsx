import { BookOpen, TrendingUp, PieChart, DollarSign, Target, Brain, Clock, Users, Star, ArrowLeft, ChevronRight, Search, Filter } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';

const courses = [
  {
    id: 'gestao-financeira',
    icon: DollarSign,
    title: 'Gestão Financeira Básica',
    description: 'Aprenda os fundamentos essenciais para organizar suas finanças pessoais e alcançar seus objetivos.',
    duration: '4 semanas (8 aulas)',
    level: 'Iniciante',
    students: '2.547',
    rating: '4.9',
    price: 'Gratuito',
    category: 'Finanças Pessoais',
    color: 'from-blue-500 to-blue-700',
    bgLight: 'bg-blue-50',
    textColor: 'text-blue-600',
    borderColor: 'border-blue-200',
    modules: 3,
  },
  {
    id: 'tipos-investimentos',
    icon: PieChart,
    title: 'Tipos de Investimentos',
    description: 'Conheça as diferentes modalidades de investimento e suas características principais.',
    duration: '4 semanas (8 aulas)',
    level: 'Iniciante',
    students: '1.893',
    rating: '4.8',
    price: 'Gratuito',
    category: 'Investimentos',
    color: 'from-indigo-500 to-indigo-700',
    bgLight: 'bg-indigo-50',
    textColor: 'text-indigo-600',
    borderColor: 'border-indigo-200',
    modules: 3,
  },
  {
    id: 'bolsa-valores',
    icon: TrendingUp,
    title: 'Introdução à Bolsa de Valores',
    description: 'Entenda como funciona o mercado de ações e como começar a investir na bolsa.',
    duration: '4 semanas (8 aulas)',
    level: 'Iniciante',
    students: '1.234',
    rating: '4.9',
    price: 'Gratuito',
    category: 'Renda Variável',
    color: 'from-sky-500 to-sky-700',
    bgLight: 'bg-sky-50',
    textColor: 'text-sky-600',
    borderColor: 'border-sky-200',
    modules: 3,
  },
  {
    id: 'renda-fixa',
    icon: BookOpen,
    title: 'Renda Fixa na Prática',
    description: 'Domine os investimentos em renda fixa e aprenda a montar uma carteira sólida.',
    duration: '4 semanas',
    level: 'Iniciante',
    students: '1.678',
    rating: '4.8',
    price: 'Gratuito',
    category: 'Renda Fixa',
    color: 'from-cyan-500 to-cyan-700',
    bgLight: 'bg-cyan-50',
    textColor: 'text-cyan-600',
    borderColor: 'border-cyan-200',
    modules: 4,
  },
  {
    id: 'capital-limitado',
    icon: Target,
    title: 'Investimento com Capital Limitado',
    description: 'Descubra estratégias para começar a investir mesmo com pouco dinheiro.',
    duration: '3 semanas',
    level: 'Iniciante',
    students: '3.156',
    rating: '4.9',
    price: 'Gratuito',
    category: 'Investimentos',
    color: 'from-blue-400 to-blue-600',
    bgLight: 'bg-blue-50',
    textColor: 'text-blue-500',
    borderColor: 'border-blue-200',
    modules: 3,
  },
  {
    id: 'mentalidade',
    icon: Brain,
    title: 'Mentalidade do Investidor',
    description: 'Desenvolva a psicologia necessária para tomar decisões financeiras inteligentes.',
    duration: '4 semanas (8 aulas)',
    level: 'Iniciante',
    students: '2.089',
    rating: '5.0',
    price: 'Gratuito',
    category: 'Desenvolvimento',
    color: 'from-violet-500 to-blue-600',
    bgLight: 'bg-violet-50',
    textColor: 'text-violet-600',
    borderColor: 'border-violet-200',
    modules: 2,
  },
];

const categories = ['Todos', 'Finanças Pessoais', 'Investimentos', 'Renda Variável', 'Renda Fixa', 'Desenvolvimento'];

export function CoursesPage({ onCourseClick, onBack }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const filtered = courses.filter((c) => {
    const matchSearch =
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCat = selectedCategory === 'Todos' || c.category === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero banner */}
      <div className="bg-gradient-to-br from-[#1e3a8a] via-[#2563eb] to-[#3b82f6] pt-28 pb-16 px-4">
        <div className="container mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-blue-200 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft size={18} />
            <span>Voltar para o início</span>
          </button>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-white mb-4" style={{ fontSize: '2.5rem', fontWeight: 800 }}>
              Educação Financeira Lumo
            </h1>
            <p className="text-blue-100 max-w-2xl" style={{ fontSize: '1.125rem' }}>
              Transformamos o comportamento financeiro das pessoas com conteúdo educacional gratuito, prático e desenvolvido por especialistas. O primeiro passo para investir com inteligência começa aqui.
            </p>
            <div className="flex flex-wrap gap-6 mt-8">
              <div className="flex items-center gap-2 text-white">
                <BookOpen size={20} />
                <span style={{ fontWeight: 600 }}>6 cursos</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <Users size={20} />
                <span style={{ fontWeight: 600 }}>+12.000 alunos</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <Star size={20} className="fill-yellow-400 text-yellow-400" />
                <span style={{ fontWeight: 600 }}>4.9 avaliação média</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white shadow-sm sticky top-[72px] z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar cursos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:border-transparent text-gray-700"
              />
            </div>

            {/* Category pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#3b82f6] text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                  style={{ fontWeight: selectedCategory === cat ? 600 : 400 }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Course grid */}
      <div className="container mx-auto px-4 py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <BookOpen size={48} className="mx-auto mb-4 opacity-40" />
            <p style={{ fontSize: '1.125rem' }}>Nenhum curso encontrado para sua busca.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filtered.map((course, index) => {
              const Icon = course.icon;
              return (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 flex flex-col"
                >
                  {/* Card header */}
                  <div className={`bg-gradient-to-br ${course.color} p-6`}>
                    <div className="flex items-start justify-between">
                      <div className="bg-white/20 backdrop-blur-sm w-14 h-14 rounded-xl flex items-center justify-center">
                        <Icon className="text-white" size={28} />
                      </div>
                      <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full" style={{ fontWeight: 600 }}>
                        {course.price}
                      </span>
                    </div>
                    <h3 className="text-white mt-4" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                      {course.title}
                    </h3>
                    <p className="text-white/80 mt-1 text-sm">{course.category}</p>
                  </div>

                  {/* Card body */}
                  <div className="p-6 flex flex-col flex-grow">
                    <p className="text-gray-600 text-sm mb-4 flex-grow">{course.description}</p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-3 mb-5">
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 text-yellow-500 mb-0.5">
                          <Star size={14} className="fill-yellow-400" />
                          <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{course.rating}</span>
                        </div>
                        <p className="text-gray-400 text-xs">Avaliação</p>
                      </div>
                      <div className="text-center border-x border-gray-100">
                        <div className="flex items-center justify-center gap-1 mb-0.5">
                          <Users size={13} className="text-gray-500" />
                          <span style={{ fontWeight: 700, fontSize: '0.9rem' }} className="text-gray-700">{course.students}</span>
                        </div>
                        <p className="text-gray-400 text-xs">Alunos</p>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 mb-0.5">
                          <BookOpen size={13} className="text-gray-500" />
                          <span style={{ fontWeight: 700, fontSize: '0.9rem' }} className="text-gray-700">{course.modules}</span>
                        </div>
                        <p className="text-gray-400 text-xs">Módulos</p>
                      </div>
                    </div>

                    {/* Duration */}
                    <div className={`flex items-center gap-2 ${course.bgLight} ${course.borderColor} border rounded-lg px-3 py-2 mb-4`}>
                      <Clock size={15} className={course.textColor} />
                      <span className={`text-sm ${course.textColor}`} style={{ fontWeight: 500 }}>{course.duration}</span>
                    </div>

                    {/* CTA */}
                    <button
                      onClick={() => onCourseClick?.(course.id)}
                      className={`w-full bg-gradient-to-r ${course.color} text-white py-3 rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2 group`}
                      style={{ fontWeight: 600 }}
                    >
                      Ver Curso
                      <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="bg-gradient-to-r from-[#1e3a8a] to-[#3b82f6] py-16 px-4 mt-8">
        <div className="container mx-auto text-center">
          <h2 className="text-white mb-3" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
            Pronto para transformar sua vida financeira?
          </h2>
          <p className="text-blue-100 mb-6 max-w-xl mx-auto">
            Educação gratuita, tecnologia e atendimento humano — tudo que você precisa para começar a investir com confiança.
          </p>
          <button
            onClick={() => onCourseClick?.('gestao-financeira')}
            className="bg-white text-[#2563eb] px-8 py-3 rounded-full hover:bg-blue-50 transition-colors"
            style={{ fontWeight: 700 }}
          >
            Começar agora — é grátis!
          </button>
        </div>
      </div>
    </div>
  );
}