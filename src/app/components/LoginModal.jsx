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

export function LoginModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1); // 1: email/senha, 2: código
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    verificationCode: ''
  });
  const [passwordError, setPasswordError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleStepOne = (e) => {
    e.preventDefault();
    
    // Validate password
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
    
    setPasswordError('');
    
    // Simula envio do código por email
    console.log('Sending verification code to:', formData.email);
    alert(`Um código de verificação foi enviado para ${formData.email}`);
    setStep(2);
  };

  const handleStepTwo = (e) => {
    e.preventDefault();
    
    console.log('Login data:', formData);
    alert('Login realizado com sucesso! Bem-vindo à Lumo.');
    onClose();
    
    // Reset form
    setStep(1);
    setFormData({
      email: '',
      password: '',
      verificationCode: ''
    });
  };

  const handleBack = () => {
    setStep(1);
    setFormData({
      ...formData,
      verificationCode: ''
    });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-hidden shadow-2xl"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white p-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Entrar na Conta</h2>
              <p className="text-blue-100 text-sm mt-1">
                {step === 1 ? 'Digite suas credenciais' : 'Código de verificação'}
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors"
              aria-label="Fechar modal"
            >
              <X size={24} />
            </button>
          </div>

          {/* Form Content */}
          <div className="p-6">
            {/* Step 1: Email e Senha */}
            {step === 1 && (
              <form onSubmit={handleStepOne} className="space-y-4">
                <div>
                  <label htmlFor="login-email" className="block text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="login-email"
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
                  <label htmlFor="login-password" className="block text-gray-700 mb-2">
                    Senha *
                  </label>
                  <input
                    type="password"
                    id="login-password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength={8}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                    placeholder="Digite sua senha"
                    aria-required="true"
                  />
                  {passwordError && (
                    <p className="text-red-500 text-sm mt-2">{passwordError}</p>
                  )}
                  <p className="text-xs text-gray-500 mt-2">
                    Mínimo 8 caracteres, 1 maiúscula, 1 minúscula e 1 caractere especial
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#3b82f6] text-white px-6 py-3 rounded-lg hover:bg-[#2563eb] transition-colors mt-6"
                >
                  Continuar
                </button>
              </form>
            )}

            {/* Step 2: Código de Verificação */}
            {step === 2 && (
              <form onSubmit={handleStepTwo} className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <p className="text-sm text-blue-800">
                    Um código de verificação foi enviado para <strong>{formData.email}</strong>
                  </p>
                </div>

                <div>
                  <label htmlFor="verification-code" className="block text-gray-700 mb-2">
                    Código de Verificação *
                  </label>
                  <input
                    type="text"
                    id="verification-code"
                    name="verificationCode"
                    value={formData.verificationCode}
                    onChange={handleChange}
                    required
                    maxLength={6}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-center text-2xl tracking-widest"
                    placeholder="000000"
                    aria-required="true"
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    Digite o código de 6 dígitos enviado para seu email
                  </p>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="flex-1 border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Voltar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-[#3b82f6] text-white px-6 py-3 rounded-lg hover:bg-[#2563eb] transition-colors"
                  >
                    Entrar
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}