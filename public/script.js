// Course Data
const coursesData = {
    'gestao-financeira': {
        title: 'Gestão Financeira Básica',
        subtitle: 'Domine os fundamentos das finanças pessoais',
        description: 'Aprenda os fundamentos essenciais para organizar suas finanças pessoais e alcançar seus objetivos financeiros de forma sustentável.',
        price: 'R$ 297,00',
        duration: '4 semanas',
        level: 'Iniciante',
        students: '2.547',
        rating: '4.9',
        instructor: 'Prof. Carlos Mendes',
        modules: [
            {
                title: 'Módulo 1: Introdução à Gestão Financeira',
                lessons: ['Conceitos básicos', 'Importância do planejamento', 'Objetivos financeiros']
            },
            {
                title: 'Módulo 2: Orçamento Pessoal',
                lessons: ['Como criar um orçamento', 'Controle de gastos', 'Ferramentas de gestão']
            },
            {
                title: 'Módulo 3: Reserva de Emergência',
                lessons: ['O que é e por que ter', 'Como calcular', 'Onde investir']
            },
            {
                title: 'Módulo 4: Planejamento de Longo Prazo',
                lessons: ['Aposentadoria', 'Patrimônio', 'Sucessão']
            }
        ],
        learnings: [
            'Criar e gerenciar um orçamento pessoal eficiente',
            'Estabelecer metas financeiras realistas',
            'Construir uma reserva de emergência',
            'Controlar gastos e evitar dívidas',
            'Planejar seu futuro financeiro'
        ],
        requirements: [
            'Não é necessário conhecimento prévio',
            'Vontade de organizar suas finanças',
            'Dedicação de 2-3 horas por semana'
        ]
    },
    'tipos-investimentos': {
        title: 'Tipos de Investimentos',
        subtitle: 'Conheça as diferentes modalidades de investimento',
        description: 'Explore o universo dos investimentos e descubra as características de cada tipo de aplicação financeira disponível no mercado.',
        price: 'R$ 347,00',
        duration: '3 semanas',
        level: 'Iniciante',
        students: '1.893',
        rating: '4.8',
        instructor: 'Prof. Ana Paula Silva',
        modules: [
            {
                title: 'Módulo 1: Visão Geral dos Investimentos',
                lessons: ['Perfil de investidor', 'Risco e retorno', 'Diversificação']
            },
            {
                title: 'Módulo 2: Renda Fixa',
                lessons: ['Tesouro Direto', 'CDB e LCI/LCA', 'Debêntures']
            },
            {
                title: 'Módulo 3: Renda Variável',
                lessons: ['Ações', 'FIIs', 'ETFs']
            },
            {
                title: 'Módulo 4: Outros Investimentos',
                lessons: ['Fundos de investimento', 'Criptomoedas', 'Investimentos no exterior']
            }
        ],
        learnings: [
            'Entender seu perfil de investidor',
            'Conhecer os principais tipos de investimentos',
            'Diferenciar renda fixa de renda variável',
            'Avaliar riscos e retornos',
            'Diversificar sua carteira de investimentos'
        ],
        requirements: [
            'Conhecimento básico de finanças (recomendado)',
            'Interesse em investir',
            'Dedicação de 2-3 horas por semana'
        ]
    },
    'bolsa-valores': {
        title: 'Introdução à Bolsa de Valores',
        subtitle: 'Aprenda a investir no mercado de ações',
        description: 'Descubra como funciona o mercado de ações e comece a investir na bolsa de valores com segurança e conhecimento.',
        price: 'R$ 497,00',
        duration: '5 semanas',
        level: 'Intermediário',
        students: '1.234',
        rating: '4.9',
        instructor: 'Prof. Roberto Andrade',
        modules: [
            {
                title: 'Módulo 1: Fundamentos do Mercado de Ações',
                lessons: ['O que é a bolsa', 'Como funciona', 'Participantes do mercado']
            },
            {
                title: 'Módulo 2: Análise de Ações',
                lessons: ['Análise fundamentalista', 'Análise técnica', 'Indicadores']
            },
            {
                title: 'Módulo 3: Estratégias de Investimento',
                lessons: ['Buy and hold', 'Day trade', 'Swing trade']
            },
            {
                title: 'Módulo 4: Gestão de Risco',
                lessons: ['Stop loss', 'Diversificação', 'Controle emocional']
            },
            {
                title: 'Módulo 5: Prática e Acompanhamento',
                lessons: ['Simulador', 'Primeira compra', 'Acompanhamento de carteira']
            }
        ],
        learnings: [
            'Entender o funcionamento da bolsa de valores',
            'Analisar empresas e ações',
            'Aplicar estratégias de investimento',
            'Gerenciar riscos adequadamente',
            'Realizar operações na prática'
        ],
        requirements: [
            'Conhecimento básico de investimentos',
            'Ter concluído o curso "Tipos de Investimentos" ou equivalente',
            'Dedicação de 3-4 horas por semana'
        ]
    },
    'renda-fixa': {
        title: 'Renda Fixa na Prática',
        subtitle: 'Monte uma carteira sólida em renda fixa',
        description: 'Domine os investimentos em renda fixa e aprenda a construir uma carteira diversificada e rentável.',
        price: 'R$ 347,00',
        duration: '4 semanas',
        level: 'Iniciante',
        students: '1.678',
        rating: '4.8',
        instructor: 'Prof. Fernanda Costa',
        modules: [
            {
                title: 'Módulo 1: Fundamentos da Renda Fixa',
                lessons: ['O que é renda fixa', 'Tipos de títulos', 'Rentabilidade']
            },
            {
                title: 'Módulo 2: Tesouro Direto',
                lessons: ['Tesouro Selic', 'Tesouro Prefixado', 'Tesouro IPCA+']
            },
            {
                title: 'Módulo 3: Títulos Privados',
                lessons: ['CDB', 'LCI e LCA', 'Debêntures e CRI/CRA']
            },
            {
                title: 'Módulo 4: Montando sua Carteira',
                lessons: ['Estratégias', 'Diversificação', 'Rebalanceamento']
            }
        ],
        learnings: [
            'Dominar os conceitos de renda fixa',
            'Escolher os melhores títulos públicos',
            'Avaliar títulos privados',
            'Montar uma carteira diversificada',
            'Otimizar sua rentabilidade'
        ],
        requirements: [
            'Conhecimento básico de finanças',
            'Ter reserva de emergência (recomendado)',
            'Dedicação de 2-3 horas por semana'
        ]
    },
    'capital-limitado': {
        title: 'Investimento com Capital Limitado',
        subtitle: 'Comece a investir mesmo com pouco dinheiro',
        description: 'Aprenda estratégias para começar sua jornada de investimentos mesmo com recursos limitados.',
        price: 'R$ 247,00',
        duration: '3 semanas',
        level: 'Iniciante',
        students: '3.156',
        rating: '4.9',
        instructor: 'Prof. Lucas Ferreira',
        modules: [
            {
                title: 'Módulo 1: Mindset do Investidor',
                lessons: ['Superando barreiras', 'Disciplina financeira', 'Consistência']
            },
            {
                title: 'Módulo 2: Investimentos Acessíveis',
                lessons: ['Tesouro Direto a partir de R$ 30', 'Fundos de investimento', 'Frações de ações']
            },
            {
                title: 'Módulo 3: Estratégias de Acumulação',
                lessons: ['Aportes mensais', 'Juros compostos', 'Reinvestimento']
            }
        ],
        learnings: [
            'Começar a investir com pouco dinheiro',
            'Criar hábitos de poupança',
            'Usar o poder dos juros compostos',
            'Investir com consistência',
            'Acelerar seu crescimento patrimonial'
        ],
        requirements: [
            'Não é necessário capital inicial alto',
            'Disposição para aprender',
            'Dedicação de 2 horas por semana'
        ]
    },
    'mentalidade': {
        title: 'Mentalidade do Investidor',
        subtitle: 'Desenvolva a psicologia do sucesso financeiro',
        description: 'Aprenda a controlar suas emoções e desenvolva a mentalidade necessária para tomar decisões financeiras inteligentes.',
        price: 'R$ 397,00',
        duration: '4 semanas',
        level: 'Todos os níveis',
        students: '2.089',
        rating: '5.0',
        instructor: 'Prof. Marcelo Santos',
        modules: [
            {
                title: 'Módulo 1: Psicologia Financeira',
                lessons: ['Vieses cognitivos', 'Emoções e dinheiro', 'Armadilhas mentais']
            },
            {
                title: 'Módulo 2: Controle Emocional',
                lessons: ['Medo e ganância', 'Paciência', 'Disciplina']
            },
            {
                title: 'Módulo 3: Tomada de Decisão',
                lessons: ['Análise racional', 'Gestão de risco', 'Planejamento']
            },
            {
                title: 'Módulo 4: Hábitos de Sucesso',
                lessons: ['Rotina de estudos', 'Networking', 'Educação contínua']
            }
        ],
        learnings: [
            'Reconhecer seus vieses cognitivos',
            'Controlar emoções ao investir',
            'Tomar decisões racionais',
            'Desenvolver disciplina financeira',
            'Criar hábitos de investidor de sucesso'
        ],
        requirements: [
            'Interesse em desenvolvimento pessoal',
            'Vontade de melhorar suas decisões financeiras',
            'Dedicação de 2-3 horas por semana'
        ]
    }
};

// Mobile Menu Toggle
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('active');
}

function closeMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.remove('active');
}

// Enrollment Modal
let currentStep = 1;

function openEnrollmentModal() {
    const modal = document.getElementById('enrollmentModal');
    modal.classList.add('active');
    currentStep = 1;
    updateModalStep();
}

function closeEnrollmentModal() {
    const modal = document.getElementById('enrollmentModal');
    modal.classList.remove('active');
    document.getElementById('enrollmentForm').reset();
    currentStep = 1;
    updateModalStep();
}

function nextStep() {
    if (currentStep < 4) {
        currentStep++;
        updateModalStep();
    }
}

function previousStep() {
    if (currentStep > 1) {
        currentStep--;
        updateModalStep();
    }
}

function updateModalStep() {
    // Update step indicator
    document.getElementById('currentStep').textContent = currentStep;
    
    // Update progress bar
    const progressBar = document.getElementById('progressBar');
    progressBar.style.width = (currentStep / 4 * 100) + '%';
    
    // Show/hide form steps
    const steps = document.querySelectorAll('.form-step');
    steps.forEach((step, index) => {
        if (index + 1 === currentStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
    
    // Show/hide buttons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    if (currentStep === 1) {
        prevBtn.style.display = 'none';
    } else {
        prevBtn.style.display = 'block';
    }
    
    if (currentStep === 4) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'block';
    } else {
        nextBtn.style.display = 'block';
        submitBtn.style.display = 'none';
    }
}

function handleEnrollmentSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    console.log('Enrollment data:', data);
    alert('Inscrição realizada com sucesso! Em breve você receberá um email de confirmação.');
    closeEnrollmentModal();
}

// Contact Form
function handleContactSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    console.log('Contact data:', data);
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    event.target.reset();
}

// Show Course Page
function showCourse(courseId) {
    const course = coursesData[courseId];
    if (!course) return;
    
    const mainContent = document.getElementById('mainContent');
    
    const priceValue = parseFloat(course.price.replace('R$ ', '').replace(',', '.'));
    const installmentValue = (priceValue / 12).toFixed(2).replace('.', ',');
    
    let modulesHTML = '';
    course.modules.forEach(module => {
        let lessonsHTML = '';
        module.lessons.forEach(lesson => {
            lessonsHTML += `
                <div class="lesson-item">
                    <span>▶️</span>
                    <span>${lesson}</span>
                </div>
            `;
        });
        
        modulesHTML += `
            <div class="module-card">
                <div class="module-header">
                    <h3 class="module-title">${module.title}</h3>
                    <span style="font-size: 0.875rem; color: #6b7280;">${module.lessons.length} aulas</span>
                </div>
                <div class="module-content">
                    ${lessonsHTML}
                </div>
            </div>
        `;
    });
    
    let learningsHTML = '';
    course.learnings.forEach(learning => {
        learningsHTML += `
            <div style="display: flex; align-items: flex-start; gap: 0.75rem;">
                <span style="color: #10b981; flex-shrink: 0;">✓</span>
                <span style="color: #4b5563;">${learning}</span>
            </div>
        `;
    });
    
    let requirementsHTML = '';
    course.requirements.forEach(requirement => {
        requirementsHTML += `
            <li class="requirement-item">
                <span style="color: #3b82f6; flex-shrink: 0;">📄</span>
                <span>${requirement}</span>
            </li>
        `;
    });
    
    mainContent.innerHTML = `
        <div class="course-page">
            <div class="course-hero">
                <div class="container">
                    <a href="#" class="back-button" onclick="showHome(); return false;">
                        ← Voltar para cursos
                    </a>
                    <span class="course-badge">${course.level}</span>
                    <h1>${course.title}</h1>
                    <p class="course-hero-subtitle">${course.subtitle}</p>
                    <div class="course-hero-meta">
                        <div>⏱️ ${course.duration}</div>
                        <div>📊 ${course.level}</div>
                        <div>👥 ${course.students} alunos</div>
                        <div>⭐ ${course.rating}</div>
                    </div>
                    <div class="course-hero-buttons">
                        <button class="btn-primary btn-lg" onclick="openEnrollmentModal()">
                            Inscrever-se - ${course.price}
                        </button>
                        <button class="btn-secondary btn-lg">Ver Aula Grátis</button>
                    </div>
                </div>
            </div>
            
            <div class="container">
                <div class="course-detail-grid">
                    <div>
                        <div class="course-detail-card">
                            <h2 style="font-size: 1.5rem; font-weight: bold; color: #111827; margin-bottom: 1rem;">
                                Sobre o curso
                            </h2>
                            <p style="color: #4b5563; line-height: 1.6;">${course.description}</p>
                        </div>
                        
                        <div class="course-detail-card">
                            <h2 style="font-size: 1.5rem; font-weight: bold; color: #111827; margin-bottom: 1.5rem;">
                                O que você vai aprender
                            </h2>
                            <div class="learning-grid">
                                ${learningsHTML}
                            </div>
                        </div>
                        
                        <div class="course-detail-card">
                            <h2 style="font-size: 1.5rem; font-weight: bold; color: #111827; margin-bottom: 1.5rem;">
                                Conteúdo do curso
                            </h2>
                            <div class="module-list">
                                ${modulesHTML}
                            </div>
                        </div>
                        
                        <div class="course-detail-card">
                            <h2 style="font-size: 1.5rem; font-weight: bold; color: #111827; margin-bottom: 1.5rem;">
                                Requisitos
                            </h2>
                            <ul class="requirements-list">
                                ${requirementsHTML}
                            </ul>
                        </div>
                    </div>
                    
                    <div>
                        <div class="course-sidebar">
                            <div class="course-price">${course.price}</div>
                            <p class="course-installments">ou 12x de R$ ${installmentValue} sem juros</p>
                            
                            <button class="btn-primary btn-full" onclick="openEnrollmentModal()">
                                Inscrever-se Agora
                            </button>
                            
                            <hr class="sidebar-divider">
                            
                            <h3 class="sidebar-title">Este curso inclui:</h3>
                            <div class="sidebar-features">
                                <div class="feature-item">
                                    <span>▶️</span>
                                    <span>Aulas em vídeo HD</span>
                                </div>
                                <div class="feature-item">
                                    <span>📄</span>
                                    <span>Material complementar</span>
                                </div>
                                <div class="feature-item">
                                    <span>🏆</span>
                                    <span>Certificado de conclusão</span>
                                </div>
                                <div class="feature-item">
                                    <span>👥</span>
                                    <span>Acesso à comunidade</span>
                                </div>
                                <div class="feature-item">
                                    <span>✓</span>
                                    <span>Acesso vitalício</span>
                                </div>
                            </div>
                            
                            <hr class="sidebar-divider">
                            
                            <h3 class="sidebar-title">Instrutor</h3>
                            <p style="color: #4b5563;">${course.instructor}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showHome() {
    location.reload();
}

// Scroll Animations
function handleScrollAnimation() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        
        if (elementTop < window.innerHeight && elementBottom > 0) {
            element.classList.add('visible');
        }
    });
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('enrollmentModal');
    if (event.target === modal) {
        closeEnrollmentModal();
    }
}

// Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Initialize scroll animations
    handleScrollAnimation();
    window.addEventListener('scroll', handleScrollAnimation);
});
