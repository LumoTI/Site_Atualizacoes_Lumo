import { ArrowLeft, Clock, BarChart, Users, CheckCircle, PlayCircle, FileText, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { EnrollmentModal } from './EnrollmentModal';
import { coursesData } from './coursesData';

export function CoursePage({ courseId, onBack }) {
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false);
  const course = coursesData[courseId];

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Curso não encontrado</h2>
          <button
            onClick={onBack}
            className="bg-[#3b82f6] text-white px-6 py-3 rounded-lg hover:bg-[#2563eb] transition-colors"
          >
            Voltar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#3b82f6] to-[#2563eb] text-white py-12">
        <div className="container mx-auto px-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft size={20} />
            Voltar para cursos
          </button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block bg-white/20 px-4 py-1 rounded-full text-sm mb-4">
              {course.level}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {course.title}
            </h1>
            <p className="text-xl text-blue-100 mb-6">
              {course.subtitle}
            </p>

            <div className="flex flex-wrap gap-6 mb-8">
              <div className="flex items-center gap-2">
                <Clock size={20} />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <BarChart size={20} />
                <span>{course.level}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users size={20} />
                <span>{course.students} alunos</span>
              </div>
              <div className="flex items-center gap-2">
                <Award size={20} />
                <span>⭐ {course.rating}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setIsEnrollmentOpen(true)}
                className="bg-white text-[#3b82f6] px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold text-lg"
              >
                Inscrever-se Gratuitamente
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Sobre o curso</h2>
              <p className="text-gray-700 leading-relaxed">{course.description}</p>
            </motion.div>

            {/* What you'll learn */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">O que você vai aprender</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {course.learnings.map((learning, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">{learning}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Modules */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl p-8 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Conteúdo do curso</h2>
              <div className="space-y-4">
                {course.modules.map((module, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="bg-gray-50 p-4 flex items-center justify-between">
                      <h3 className="font-semibold text-gray-900">{module.title}</h3>
                      <span className="text-sm text-gray-500">{module.lessons.length} aulas</span>
                    </div>
                    <div className="p-4 space-y-2">
                      {module.lessons.map((lesson, lessonIndex) => (
                        <div key={lessonIndex} className="flex items-center gap-3 text-gray-700">
                          <PlayCircle size={16} className="text-[#3b82f6]" />
                          <span>{lesson}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Requirements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl p-8 shadow-sm"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Requisitos</h2>
              <ul className="space-y-3">
                {course.requirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <FileText className="text-[#3b82f6] flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">{req}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Course Bonuses - Only show if they exist */}
            {course.courseBonuses && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 shadow-sm border-2 border-blue-200"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">🎁 Bônus do Curso</h2>
                <ul className="space-y-3">
                  {course.courseBonuses.map((bonus, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
                      <span className="text-gray-700 font-medium">{bonus}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            {/* Course Format - Only show if it exists */}
            {course.courseFormat && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-white rounded-2xl p-8 shadow-sm"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-4">📋 Formato do Curso</h2>
                <p className="text-gray-700 leading-relaxed">{course.courseFormat}</p>
              </motion.div>
            )}

            {/* Certification - Only show if it exists */}
            {course.certification && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-2xl p-8 shadow-sm border-2 border-amber-200"
              >
                <div className="flex items-start gap-4">
                  <Award className="text-amber-600 flex-shrink-0" size={32} />
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Certificação</h2>
                    <p className="text-gray-700 leading-relaxed">{course.certification}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-6 shadow-sm sticky top-24"
            >
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-[#3b82f6] mb-2">
                  Gratuito
                </div>
                <p className="text-gray-600">Acesso completo ao curso</p>
              </div>

              <button
                onClick={() => setIsEnrollmentOpen(true)}
                className="w-full bg-[#3b82f6] text-white py-3 rounded-lg hover:bg-[#2563eb] transition-colors font-semibold mb-4"
              >
                Inscrever-se Agora
              </button>

              <div className="border-t border-gray-200 pt-4 space-y-4">
                <h3 className="font-bold text-gray-900">Este curso inclui:</h3>
                <div className="space-y-3 text-sm text-gray-700">
                  <div className="flex items-center gap-3">
                    <PlayCircle size={18} className="text-[#3b82f6]" />
                    <span>Aulas em vídeo HD</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <FileText size={18} className="text-[#3b82f6]" />
                    <span>Material complementar</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Award size={18} className="text-[#3b82f6]" />
                    <span>Certificado de conclusão</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users size={18} className="text-[#3b82f6]" />
                    <span>Acesso à comunidade</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle size={18} className="text-[#3b82f6]" />
                    <span>Acesso vitalício</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 mt-6 pt-4">
                <h3 className="font-bold text-gray-900 mb-2">Instrutor</h3>
                <p className="text-gray-700">{course.instructor}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <EnrollmentModal
        isOpen={isEnrollmentOpen}
        onClose={() => setIsEnrollmentOpen(false)}
        courseName={course.title}
      />
    </div>
  );
}