import { X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Password validation function
const validatePassword = (password) => {
  const minLength = password.length >= 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  
  return {
    isValid: minLength && hasUpperCase && hasLowerCase && hasSpecialChar,
    errors: {
      minLength,
      hasUpperCase,
      hasLowerCase,
      hasSpecialChar
    }
  };
};

export function EnrollmentModal({ isOpen, onClose, courseName }) {
  const [step, setStep] = useState(1);
  const [passwordError, setPasswordError] = useState('');
  const [formData, setFormData] = useState({
    // Step 1 - Personal Info
    fullName: '',
    email: '',
    phone: '',
    birthDate: '',
    password: '',
    confirmPassword: '',
    
    // Step 2 - Course Selection  
    selectedCourse: courseName || '',
    
    // Step 3 - Additional Info
    howDidYouHear: '',
    investmentExperience: 'beginner',
    goals: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step < 3) {
      // Validate passwords on step 1
      if (step === 1) {
        // Validate password strength
        const validation = validatePassword(formData.password);
        if (!validation.isValid) {
          const errors = [];
          if (!validation.errors.minLength) errors.push('mínimo 8 caracteres');
          if (!validation.errors.hasUpperCase) errors.push('1 letra maiúscula');
          if (!validation.errors.hasLowerCase) errors.push('1 letra minúscula');
          if (!validation.errors.hasSpecialChar) errors.push('1 caractere especial');
          
          setPasswordError(`A senha deve conter: ${errors.join(', ')}`);
          return;
        }
        
        // Check if passwords match
        if (formData.password !== formData.confirmPassword) {
          setPasswordError('As senhas não coincidem!');
          return;
        }
        
        setPasswordError('');
      }
      setStep(step + 1);
    } else {
      // Final submission
      console.log('Enrollment data:', formData);
      alert('Inscrição realizada com sucesso! Em breve você receberá um email de confirmação.');
      onClose();
      setStep(1);
      setPasswordError('');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        birthDate: '',
        password: '',
        confirmPassword: '',
        selectedCourse: courseName || '',
        howDidYouHear: '',
        investmentExperience: 'beginner',
        goals: ''
      });
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white p-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Inscrição - Lumo</h2>
              <p className="text-blue-100 text-sm mt-1">Etapa {step} de 3</p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors"
              aria-label="Fechar modal"
            >
              <X size={24} />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="h-2 bg-gray-200">
            <div
              className="h-full bg-[#3b82f6] transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
            {/* Step 1 - Personal Info */}
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Informações Pessoais</h3>
                
                <div>
                  <label htmlFor="enroll-fullName" className="block text-gray-700 mb-2">Nome Completo *</label>
                  <input
                    type="text"
                    id="enroll-fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                    placeholder="Seu nome completo"
                    aria-required="true"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enroll-email" className="block text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      id="enroll-email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                      placeholder="seu@email.com"
                      aria-required="true"
                    />
                  </div>

                  <div>
                    <label htmlFor="enroll-phone" className="block text-gray-700 mb-2">Telefone *</label>
                    <input
                      type="tel"
                      id="enroll-phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                      placeholder="(11) 12345-6789"
                      aria-required="true"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="enroll-birthDate" className="block text-gray-700 mb-2">Data de Nascimento *</label>
                  <input
                    type="date"
                    id="enroll-birthDate"
                    name="birthDate"
                    value={formData.birthDate}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                    aria-required="true"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enroll-password" className="block text-gray-700 mb-2">Senha *</label>
                    <input
                      type="password"
                      id="enroll-password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                      placeholder="Sua senha"
                      aria-required="true"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Mínimo 8 caracteres, 1 maiúscula, 1 minúscula e 1 caractere especial
                    </p>
                  </div>

                  <div>
                    <label htmlFor="enroll-confirmPassword" className="block text-gray-700 mb-2">Confirmar Senha *</label>
                    <input
                      type="password"
                      id="enroll-confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                      placeholder="Confirme sua senha"
                      aria-required="true"
                    />
                  </div>
                </div>
                {passwordError && <p className="text-red-500 text-sm mt-2">{passwordError}</p>}
              </div>
            )}

            {/* Step 2 - Course Selection */}
            {step === 2 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Seleção de Curso</h3>
                
                <div>
                  <label htmlFor="enroll-selectedCourse" className="block text-gray-700 mb-2">Curso *</label>
                  <select
                    id="enroll-selectedCourse"
                    name="selectedCourse"
                    value={formData.selectedCourse}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                    aria-required="true"
                  >
                    <option value="">Selecione um curso</option>
                    <option value="gestao-financeira">Gestão Financeira Básica</option>
                    <option value="tipos-investimentos">Tipos de Investimentos</option>
                    <option value="bolsa-valores">Introdução à Bolsa de Valores</option>
                    <option value="renda-fixa">Renda Fixa na Prática</option>
                    <option value="capital-limitado">Investimento com Capital Limitado</option>
                    <option value="mentalidade">Mentalidade do Investidor</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 3 - Additional Info */}
            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Informações Adicionais</h3>
                
                <div>
                  <label htmlFor="enroll-howDidYouHear" className="block text-gray-700 mb-2">Como você conheceu a Lumo?</label>
                  <select
                    id="enroll-howDidYouHear"
                    name="howDidYouHear"
                    value={formData.howDidYouHear}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                  >
                    <option value="">Selecione</option>
                    <option value="google">Google</option>
                    <option value="social-media">Redes Sociais</option>
                    <option value="friend">Indicação de Amigo</option>
                    <option value="youtube">YouTube</option>
                    <option value="other">Outro</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="enroll-investmentExperience" className="block text-gray-700 mb-2">Nível de Experiência em Investimentos</label>
                  <select
                    id="enroll-investmentExperience"
                    name="investmentExperience"
                    value={formData.investmentExperience}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                  >
                    <option value="beginner">Iniciante</option>
                    <option value="intermediate">Intermediário</option>
                    <option value="advanced">Avançado</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="enroll-goals" className="block text-gray-700 mb-2">Quais são seus objetivos financeiros?</label>
                  <textarea
                    id="enroll-goals"
                    name="goals"
                    value={formData.goals}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#3b82f6] resize-none"
                    placeholder="Conte-nos sobre seus objetivos..."
                  />
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-3 mt-6">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="flex-1 border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Voltar
                </button>
              )}
              <button
                type="submit"
                className="flex-1 bg-[#3b82f6] text-white px-6 py-3 rounded-lg hover:bg-[#2563eb] transition-colors"
              >
                {step < 3 ? 'Próximo' : 'Finalizar Inscrição'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}