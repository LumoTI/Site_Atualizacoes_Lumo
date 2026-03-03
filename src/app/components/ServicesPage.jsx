import { motion } from 'motion/react';
import { useState } from 'react';
import PersonIcon from '@mui/icons-material/Person';
import GroupsIcon from '@mui/icons-material/Groups';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

export function ServicesPage({ onBack }) {
  const [activeService, setActiveService] = useState('individual');

  const services = {
    'individual': {
      icon: PersonIcon,
      title: 'Consultoria Individual',
      subtitle: 'Planejamento Personalizado para Seus Objetivos',
      description: 'Assessoria financeira one-on-one totalmente personalizada para suas metas, perfil e momento de vida. Construa seu patrimônio com estratégias customizadas e acompanhamento contínuo.',
      color: 'from-[#3b82f6] to-[#2563eb]',
      heroImage: '💼',
      price: 'A partir de R$ 299/mês',
      duration: 'Sessões de 60 minutos',
      frequency: 'Encontros quinzenais',
      benefits: [
        {
          title: 'Análise Completa de Perfil',
          description: 'Avaliação profunda do seu perfil de investidor, tolerância a risco, objetivos financeiros e momento de vida.',
          icon: PersonIcon
        },
        {
          title: 'Planejamento Financeiro Personalizado',
          description: 'Estratégia customizada considerando sua renda, despesas, objetivos de curto, médio e longo prazo.',
          icon: CalendarMonthIcon
        },
        {
          title: 'Carteira de Investimentos sob Medida',
          description: 'Construção e alocação de carteira diversificada alinhada aos seus objetivos e perfil de risco.',
          icon: TrendingUpIcon
        },
        {
          title: 'Acompanhamento Contínuo',
          description: 'Revisões periódicas da carteira, rebalanceamento estratégico e ajustes conforme mudanças no mercado.',
          icon: CheckCircleIcon
        }
      ],
      process: [
        {
          step: '1',
          title: 'Diagnóstico Inicial',
          description: 'Primeira sessão de 90 minutos para entender sua situação atual, objetivos e expectativas.'
        },
        {
          step: '2',
          title: 'Planejamento Estratégico',
          description: 'Desenvolvimento do seu plano financeiro personalizado com metas claras e prazos definidos.'
        },
        {
          step: '3',
          title: 'Implementação',
          description: 'Abertura de contas, escolha de produtos e início dos investimentos de acordo com o planejamento.'
        },
        {
          step: '4',
          title: 'Acompanhamento',
          description: 'Encontros quinzenais para monitorar evolução, tirar dúvidas e ajustar estratégias.'
        }
      ],
      idealFor: [
        'Profissionais que buscam começar a investir com segurança',
        'Investidores que desejam otimizar suas carteiras',
        'Pessoas planejando grandes objetivos (aposentadoria, casa própria, etc.)',
        'Quem busca atenção exclusiva e estratégias personalizadas'
      ]
    },
    'group': {
      icon: GroupsIcon,
      title: 'Consultoria em Grupo',
      subtitle: 'Aprenda e Cresça com uma Comunidade de Investidores',
      description: 'Participe de sessões colaborativas onde você aprende com outros investidores, compartilha experiências e constrói uma rede de contatos valiosa no mundo dos investimentos.',
      color: 'from-[#2563eb] to-[#1e3a8a]',
      heroImage: '👥',
      price: 'R$ 149/mês',
      duration: 'Sessões de 90 minutos',
      frequency: 'Encontros semanais',
      benefits: [
        {
          title: 'Workshops Mensais',
          description: 'Sessões temáticas sobre diferentes aspectos do mercado financeiro, conduzidas por especialistas.',
          icon: GroupsIcon
        },
        {
          title: 'Análises de Mercado em Grupo',
          description: 'Discussões coletivas sobre tendências, oportunidades e estratégias de investimento.',
          icon: TrendingUpIcon
        },
        {
          title: 'Estudos de Caso Reais',
          description: 'Análise de situações reais de investimento, aprendendo com sucessos e erros de outros investidores.',
          icon: CheckCircleIcon
        },
        {
          title: 'Networking Qualificado',
          description: 'Construa relacionamentos com outros investidores, troque experiências e expanda sua visão de mercado.',
          icon: PersonIcon
        }
      ],
      process: [
        {
          step: '1',
          title: 'Inscrição e Onboarding',
          description: 'Participe de uma sessão de boas-vindas e conheça a dinâmica do grupo e outros membros.'
        },
        {
          step: '2',
          title: 'Workshops Semanais',
          description: 'Participe de encontros online ou presenciais com temas variados e discussões aprofundadas.'
        },
        {
          step: '3',
          title: 'Comunidade Online',
          description: 'Acesso a grupo exclusivo para tirar dúvidas, compartilhar insights e manter contato com os membros.'
        },
        {
          step: '4',
          title: 'Eventos Especiais',
          description: 'Participação em webinars, palestras com convidados especiais e eventos de networking.'
        }
      ],
      idealFor: [
        'Iniciantes que querem aprender em um ambiente colaborativo',
        'Investidores que valorizam troca de experiências',
        'Pessoas que buscam networking no mercado financeiro',
        'Quem prefere um investimento mais acessível em educação financeira'
      ]
    },
    'technology': {
      icon: TrendingUpIcon,
      title: 'Tecnologia de Investimentos',
      subtitle: 'Inteligência Artificial a Serviço dos Seus Investimentos',
      description: 'Plataforma avançada que utiliza algoritmos inteligentes para analisar mercado, monitorar sua carteira e fornecer insights acionáveis em tempo real, 24/7.',
      color: 'from-[#1e3a8a] to-[#1e40af]',
      heroImage: '🤖',
      price: 'R$ 79/mês',
      duration: 'Acesso ilimitado',
      frequency: 'Disponível 24/7',
      benefits: [
        {
          title: 'Dashboard Intuitivo',
          description: 'Visualize toda sua carteira de investimentos em um só lugar, com gráficos e métricas de performance.',
          icon: TrendingUpIcon
        },
        {
          title: 'Análises Automatizadas',
          description: 'Algoritmos analisam milhares de ativos diariamente e identificam oportunidades alinhadas ao seu perfil.',
          icon: CheckCircleIcon
        },
        {
          title: 'Alertas Personalizados',
          description: 'Receba notificações sobre oportunidades, riscos e momentos ideais para rebalancear sua carteira.',
          icon: AccessTimeIcon
        },
        {
          title: 'Relatórios Detalhados',
          description: 'Relatórios mensais completos sobre performance, alocação de ativos e sugestões de otimização.',
          icon: CalendarMonthIcon
        }
      ],
      process: [
        {
          step: '1',
          title: 'Cadastro e Configuração',
          description: 'Crie sua conta, conecte suas contas de investimento e configure suas preferências.'
        },
        {
          step: '2',
          title: 'Sincronização Automática',
          description: 'A plataforma sincroniza automaticamente todos os seus investimentos e consolida os dados.'
        },
        {
          step: '3',
          title: 'Análise e Recomendações',
          description: 'Receba análises diárias sobre sua carteira e sugestões de otimização baseadas em IA.'
        },
        {
          step: '4',
          title: 'Acompanhamento Contínuo',
          description: 'Monitore em tempo real o desempenho dos seus investimentos e receba alertas importantes.'
        }
      ],
      idealFor: [
        'Investidores que buscam autonomia com suporte tecnológico',
        'Pessoas que querem monitorar investimentos em tempo real',
        'Quem valoriza análises baseadas em dados e algoritmos',
        'Investidores que desejam uma solução acessível e eficiente'
      ],
      features: [
        {
          title: 'Integração Multi-Corretoras',
          description: 'Conecte todas as suas contas de investimento em um único dashboard'
        },
        {
          title: 'Análise de Risco',
          description: 'Avaliação contínua do nível de risco da sua carteira'
        },
        {
          title: 'Simulador de Cenários',
          description: 'Teste diferentes estratégias antes de implementá-las'
        },
        {
          title: 'Comparador de Ativos',
          description: 'Compare rentabilidade, risco e características de diferentes investimentos'
        },
        {
          title: 'Histórico Completo',
          description: 'Acesse todo o histórico de transações e performance'
        },
        {
          title: 'API Aberta',
          description: 'Integre com outras ferramentas e automatize operações'
        }
      ]
    }
  };

  const current = services[activeService];
  const IconComponent = current.icon;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header da Página */}
      <div className="bg-gradient-to-r from-[#3b82f6] to-[#1e3a8a] text-white py-8">
        <div className="container mx-auto px-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 mb-6 hover:opacity-80 transition-opacity"
          >
            <ArrowBackIcon />
            <span>Voltar</span>
          </button>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Nossas Soluções
            </h1>
            <p className="text-lg md:text-xl opacity-90 max-w-3xl">
              Combinamos consultoria especializada e tecnologia de ponta para transformar sua jornada de investimentos
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Tabs de Navegação */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-center gap-4 mb-12"
        >
          <button
            onClick={() => setActiveService('individual')}
            className={`px-6 py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
              activeService === 'individual'
                ? 'bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
            }`}
          >
            <PersonIcon className="mr-2" />
            Individual
          </button>
          <button
            onClick={() => setActiveService('group')}
            className={`px-6 py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
              activeService === 'group'
                ? 'bg-gradient-to-r from-[#2563eb] to-[#1e3a8a] text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
            }`}
          >
            <GroupsIcon className="mr-2" />
            Em Grupo
          </button>
          <button
            onClick={() => setActiveService('technology')}
            className={`px-6 py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
              activeService === 'technology'
                ? 'bg-gradient-to-r from-[#1e3a8a] to-[#1e40af] text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
            }`}
          >
            <TrendingUpIcon className="mr-2" />
            Tecnologia
          </button>
        </motion.div>

        {/* Conteúdo do Serviço Ativo */}
        <motion.div
          key={activeService}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto"
        >
          {/* Hero Section do Serviço */}
          <div className={`bg-gradient-to-r ${current.color} rounded-2xl p-8 md:p-12 mb-8 text-white shadow-xl`}>
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="text-8xl">{current.heroImage}</div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-bold mb-3">
                  {current.title}
                </h2>
                <p className="text-xl md:text-2xl opacity-90 mb-4">
                  {current.subtitle}
                </p>
                <p className="text-lg opacity-85 mb-6">
                  {current.description}
                </p>
                
                {/* Informações de Preço e Detalhes */}
                <div className="flex flex-wrap gap-6 justify-center md:justify-start">
                  <div className="flex items-center gap-2">
                    <AttachMoneyIcon />
                    <span className="font-semibold">{current.price}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <AccessTimeIcon />
                    <span className="font-semibold">{current.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CalendarMonthIcon />
                    <span className="font-semibold">{current.frequency}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Benefícios */}
          <div className="mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-6 text-center">
              Principais Benefícios
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {current.benefits.map((benefit, index) => {
                const BenefitIcon = benefit.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300"
                  >
                    <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${current.color} mb-4`}>
                      <BenefitIcon sx={{ fontSize: 32, color: 'white' }} />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">
                      {benefit.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Como Funciona */}
          <div className="mb-12 bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Como Funciona
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {current.process.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${current.color} text-white flex items-center justify-center text-2xl font-bold mb-4`}>
                    {step.step}
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    {step.title}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                  {index < current.process.length - 1 && (
                    <div className="hidden lg:block absolute top-6 -right-3 w-6 h-0.5 bg-gray-300"></div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Features Adicionais (apenas para Tecnologia) */}
          {activeService === 'technology' && current.features && (
            <div className="mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-6 text-center">
                Funcionalidades da Plataforma
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {current.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="bg-white rounded-lg p-5 shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-[#3b82f6]"
                  >
                    <h4 className="font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {feature.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Ideal Para */}
          <div className="mb-12 bg-blue-50 border-l-4 border-[#3b82f6] rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Ideal Para Você Se:
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {current.idealFor.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircleIcon className="text-[#3b82f6] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* CTA Final */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={`bg-gradient-to-r ${current.color} rounded-2xl p-8 md:p-12 text-white text-center shadow-xl`}
          >
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Pronto para Começar?
            </h3>
            <p className="text-lg md:text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Dê o primeiro passo rumo à sua independência financeira. Nossa equipe está pronta para ajudá-lo!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-[#3b82f6] px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg">
                Contratar Agora
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors">
                Agendar Demonstração
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
