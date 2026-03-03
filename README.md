# 💰 Lumo - Plataforma de Educação Financeira

Protótipo de landing page responsiva para a plataforma Lumo, focada em educação financeira e investimentos gratuitos para iniciantes.

## 🚀 Tecnologias

- React 18
- Vite
- Tailwind CSS v4
- Motion (animações)
- Material UI
- Lucide Icons

## 📦 Instalação

```bash
npm install
npm run dev
```

Acesse: `http://localhost:5173`

## 🎯 Funcionalidades

- **Landing Page Completa**: Hero com logo animada, cursos, sobre, contato e rodapé
- **Sistema de Autenticação**: Modal de Login/Cadastro separado
- **6 Cursos Gratuitos para Iniciantes**:
  - Gestão Financeira Básica
  - Tipos de Investimentos
  - Introdução à Bolsa de Valores
  - Renda Fixa na Prática
  - Investimento com Capital Limitado
  - Mentalidade do Investidor
- **Páginas Individuais**: Cada curso tem sua página detalhada
- **Formulário de Inscrição Simplificado**: 3 etapas (dados pessoais, seleção de curso, informações adicionais)
- **Formulário de Contato**: Com simulação de envio de email
- **Design Responsivo**: Desktop, tablet e mobile
- **Animações Suaves**: Scroll animado com Motion
- **Acessibilidade**: Labels ARIA, navegação por teclado, contraste adequado

## 📂 Estrutura

```
src/
├── app/
│   ├── components/
│   │   ├── Header.jsx (com botões Login e Inscreva-se)
│   │   ├── HeroSection.jsx (com logo animada)
│   │   ├── CoursesSection.jsx
│   │   ├── AboutSection.jsx (sem stats, com texto sobre expansão futura)
│   │   ├── ContactSection.jsx (com envio de email)
│   │   ├── Footer.jsx (sem Facebook)
│   │   ├── CoursePage.jsx (cursos gratuitos)
│   │   ├── EnrollmentModal.jsx (3 etapas simplificadas)
│   │   ├── LoginModal.jsx (cadastro separado)
│   │   └── coursesData.js
│   └── App.tsx
└── styles/
    ├── theme.css
    └── fonts.css
```

## 🎨 Identidade Visual

- Cor principal: Azul Lumo (`#1e3a8a` / `#3b82f6`)
- Logo: Texto gradiente animado
- Tipografia: Sistema padrão
- Layout: Clean e moderno

## 📱 Responsividade

✅ Desktop (1920px+)  
✅ Tablet (768px - 1024px)  
✅ Mobile (320px - 767px)

## ♿ Acessibilidade

✅ Labels ARIA em todos os formulários e botões  
✅ Navegação por teclado  
✅ Contraste adequado de cores  
✅ Alt text em ícones funcionais  

## 🆓 Modelo de Negócio

- **Atual**: Todos os cursos são 100% gratuitos para iniciantes
- **Futuro**: Consultorias individuais e em grupo + cursos avançados pagos (valores a definir)

## 📧 Contato

Email configurado para feedback: `contato@lumo.com.br`

## 🛠️ Build para Produção

```bash
npm run build
```

Arquivos gerados em: `dist/`

## 📄 Licença

Projeto protótipo - Lumo Platform © 2026