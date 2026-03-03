import { motion } from 'motion/react';
import PersonIcon from '@mui/icons-material/Person';
import GroupsIcon from '@mui/icons-material/Groups';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

export function ServicesSection() {
  const services = [
    {
      icon: PersonIcon,
      title: 'Consultoria Individual',
      description: 'Assessoria personalizada para seus objetivos financeiros, com análise de perfil de investidor e estratégias customizadas para construir e otimizar seu patrimônio.',
      features: [
        'Análise de perfil de investidor',
        'Planejamento financeiro personalizado',
        'Acompanhamento contínuo',
        'Rebalanceamento de carteira'
      ],
      color: 'from-[#3b82f6] to-[#2563eb]'
    },
    {
      icon: GroupsIcon,
      title: 'Consultoria em Grupo',
      description: 'Sessões colaborativas de educação financeira e investimentos, onde você aprende com outros investidores em um ambiente de troca e crescimento coletivo.',
      features: [
        'Workshops mensais',
        'Discussões de mercado',
        'Estudos de caso reais',
        'Networking com investidores'
      ],
      color: 'from-[#2563eb] to-[#1e3a8a]'
    },
    {
      icon: TrendingUpIcon,
      title: 'Tecnologia de Investimentos',
      description: 'Plataforma inteligente que utiliza algoritmos avançados para analisar oportunidades, monitorar carteiras e fornecer insights acionáveis em tempo real.',
      features: [
        'Dashboard intuitivo',
        'Análises automatizadas',
        'Alertas personalizados',
        'Relatórios detalhados'
      ],
      color: 'from-[#1e3a8a] to-[#1e40af]'
    }
  ];

  return (
    <section id="servicos" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Cabeçalho da Seção */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nossas Soluções
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Combinamos consultoria especializada e tecnologia de ponta para transformar sua jornada de investimentos
          </p>
        </motion.div>

        {/* Grid de Serviços */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="bg-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Ícone com gradiente */}
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${service.color} mb-6`}>
                  <IconComponent sx={{ fontSize: 40, color: 'white' }} />
                </div>

                {/* Título */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>

                {/* Descrição */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <svg
                        className="w-5 h-5 text-[#3b82f6] mt-0.5 mr-3 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`mt-6 w-full py-3 px-6 bg-gradient-to-r ${service.color} text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300`}
                >
                  Saber Mais
                </motion.button>
              </motion.div>
            );
          })}
        </div>

        {/* Call to Action Final */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-600 mb-6">
            Não sabe qual solução é ideal para você?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#3b82f6] text-white px-8 py-4 rounded-full hover:bg-[#2563eb] transition-colors text-lg font-semibold shadow-lg hover:shadow-xl"
          >
            Fale com um Especialista
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
