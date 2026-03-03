import { motion } from 'motion/react';
import { useState } from 'react';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import ShowChartIcon from '@mui/icons-material/ShowChart';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SecurityIcon from '@mui/icons-material/Security';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import TimelineIcon from '@mui/icons-material/Timeline';

export function InvestmentTypesPage({ onBack }) {
  const [activeTab, setActiveTab] = useState('renda-fixa');

  const investmentTypes = {
    'renda-fixa': {
      title: 'Renda Fixa',
      icon: AccountBalanceIcon,
      description: 'Investimentos com rentabilidade previsível, ideais para quem busca segurança e estabilidade.',
      color: 'from-[#3b82f6] to-[#2563eb]',
      characteristics: [
        {
          icon: SecurityIcon,
          title: 'Menor Risco',
          description: 'Proteção do capital investido'
        },
        {
          icon: TimelineIcon,
          title: 'Rentabilidade Previsível',
          description: 'Você sabe quanto vai receber'
        },
        {
          icon: AttachMoneyIcon,
          title: 'Reserva de Emergência',
          description: 'Ideal para objetivos de curto prazo'
        },
        {
          icon: TrendingUpIcon,
          title: 'Proteção do Patrimônio',
          description: 'Preservação do poder de compra'
        }
      ],
      products: [
        {
          name: 'Tesouro Direto',
          description: 'Títulos públicos emitidos pelo Governo Federal. Considerado o investimento mais seguro do Brasil, pois o risco de crédito é do próprio governo.',
          risk: 'Muito Baixo',
          liquidity: 'Alta',
          minInvestment: 'A partir de R$ 30',
          profitability: '100% a 110% do CDI ou IPCA+',
          term: 'De 1 a 35 anos',
          taxation: 'IR regressivo (22,5% a 15%)',
          details: [
            'Tesouro Selic: ideal para reserva de emergência',
            'Tesouro Prefixado: você sabe exatamente quanto vai receber',
            'Tesouro IPCA+: proteção contra a inflação',
            'Possibilidade de venda antecipada com liquidez diária'
          ]
        },
        {
          name: 'CDB (Certificado de Depósito Bancário)',
          description: 'Título emitido por bancos para captar recursos e financiar suas atividades. Protegido pelo FGC (Fundo Garantidor de Créditos) até R$ 250 mil por CPF e instituição.',
          risk: 'Baixo',
          liquidity: 'Variável',
          minInvestment: 'A partir de R$ 100',
          profitability: '90% a 130% do CDI',
          term: 'De 1 mês a 5 anos',
          taxation: 'IR regressivo (22,5% a 15%)',
          details: [
            'CDB de liquidez diária: pode resgatar quando quiser',
            'CDB com prazo: oferece rentabilidade maior',
            'Quanto maior o prazo, maior tende ser a rentabilidade',
            'Bancos médios e pequenos costumam pagar mais'
          ]
        },
        {
          name: 'LCI e LCA',
          description: 'Letras de Crédito Imobiliário (LCI) e do Agronegócio (LCA). Títulos emitidos por bancos para financiar esses setores. Principal vantagem: isentas de Imposto de Renda para pessoa física.',
          risk: 'Baixo',
          liquidity: 'Média',
          minInvestment: 'A partir de R$ 1.000',
          profitability: '80% a 95% do CDI',
          term: 'De 90 dias a 3 anos',
          taxation: 'Isento de IR para pessoa física',
          details: [
            'Isenção de IR pode compensar rentabilidade menor',
            'Geralmente têm carência (período mínimo de investimento)',
            'Também protegidas pelo FGC até R$ 250 mil',
            'Compare a rentabilidade líquida com CDBs'
          ]
        },
        {
          name: 'Debêntures',
          description: 'Títulos de dívida emitidos por empresas privadas para financiar projetos e expansão. Oferecem rentabilidade maior em troca de um risco um pouco mais elevado.',
          risk: 'Médio',
          liquidity: 'Baixa a Média',
          minInvestment: 'A partir de R$ 1.000',
          profitability: 'IPCA+ 4% a 8% ou CDI+ 1% a 3%',
          term: 'De 2 a 10 anos',
          taxation: 'IR regressivo ou isentas (incentivadas)',
          details: [
            'Debêntures incentivadas: isentas de IR para infraestrutura',
            'Avalie o rating de crédito da empresa emissora',
            'Não têm proteção do FGC',
            'Podem oferecer rentabilidade superior ao Tesouro'
          ]
        }
      ]
    },
    'renda-variavel': {
      title: 'Renda Variável',
      icon: ShowChartIcon,
      description: 'Investimentos com rentabilidade imprevisível, que podem oscilar e oferecer maior potencial de retorno no longo prazo.',
      color: 'from-[#1e3a8a] to-[#1e40af]',
      characteristics: [
        {
          icon: TrendingUpIcon,
          title: 'Maior Potencial de Retorno',
          description: 'Possibilidade de ganhos superiores'
        },
        {
          icon: TimelineIcon,
          title: 'Rentabilidade Não Garantida',
          description: 'Oscilações de curto prazo'
        },
        {
          icon: AttachMoneyIcon,
          title: 'Ideal para Longo Prazo',
          description: 'Construção de patrimônio'
        },
        {
          icon: SecurityIcon,
          title: 'Diversificação',
          description: 'Proteja-se com múltiplos ativos'
        }
      ],
      products: [
        {
          name: 'Ações',
          description: 'Frações do capital social de empresas negociadas na Bolsa de Valores. Ao comprar uma ação, você se torna sócio da empresa e participa dos seus resultados.',
          risk: 'Alto',
          liquidity: 'Alta',
          minInvestment: 'A partir de R$ 10',
          profitability: 'Variável (média histórica: 12-15% a.a.)',
          term: 'Recomendado: acima de 5 anos',
          taxation: 'IR de 15% sobre ganhos (até R$ 20mil/mês isento)',
          details: [
            'Dividendos: receba parte dos lucros da empresa',
            'Ganho de capital: lucro na valorização das ações',
            'Análise fundamentalista: avalie a saúde da empresa',
            'Análise técnica: estude padrões gráficos e tendências'
          ]
        },
        {
          name: 'Fundos Imobiliários (FIIs)',
          description: 'Fundos que investem em empreendimentos imobiliários como shoppings, lajes corporativas, galpões logísticos e imóveis residenciais. Receba rendimentos mensais de aluguéis.',
          risk: 'Médio a Alto',
          liquidity: 'Alta',
          minInvestment: 'A partir de R$ 100',
          profitability: 'Variável (dividend yield: 6-10% a.a.)',
          term: 'Recomendado: acima de 3 anos',
          taxation: 'Rendimentos isentos de IR / Ganho capital: 20%',
          details: [
            'Rendimentos mensais isentos de Imposto de Renda',
            'Diversifique entre FIIs de tijolo e de papel',
            'Avalie o histórico de distribuições do fundo',
            'Investimento em imóveis sem burocracia'
          ]
        },
        {
          name: 'ETFs (Exchange Traded Funds)',
          description: 'Fundos de índice negociados em bolsa que replicam carteiras de investimentos. Oferecem diversificação automática com custos baixos e praticidade.',
          risk: 'Médio a Alto',
          liquidity: 'Alta',
          minInvestment: 'A partir de R$ 50',
          profitability: 'Variável (segue o índice replicado)',
          term: 'Recomendado: acima de 5 anos',
          taxation: 'IR de 15% sobre ganhos de capital',
          details: [
            'BOVA11: replica o Ibovespa (principais ações brasileiras)',
            'IVVB11: exposição ao S&P 500 (ações americanas)',
            'Baixas taxas de administração (0,2% a 0,5% a.a.)',
            'Diversificação instantânea em diversos ativos'
          ]
        },
        {
          name: 'BDRs (Brazilian Depositary Receipts)',
          description: 'Certificados de depósito que representam ações de empresas estrangeiras negociadas no Brasil. Invista em gigantes globais como Apple, Google e Tesla sem sair da B3.',
          risk: 'Alto',
          liquidity: 'Alta',
          minInvestment: 'A partir de R$ 50',
          profitability: 'Variável + Variação cambial',
          term: 'Recomendado: acima de 5 anos',
          taxation: 'IR de 15% sobre ganhos de capital',
          details: [
            'Exposição ao mercado internacional',
            'Proteção cambial: dólar em valorização beneficia',
            'Acesso a empresas de tecnologia e inovação',
            'Dividendos também são pagos (com retenção de IR)'
          ]
        }
      ]
    }
  };

  const currentType = investmentTypes[activeTab];
  const IconComponent = currentType.icon;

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
              Tipos de Investimentos
            </h1>
            <p className="text-lg md:text-xl opacity-90 max-w-3xl">
              Entenda as principais categorias de investimentos e escolha a melhor estratégia para seus objetivos financeiros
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
            onClick={() => setActiveTab('renda-fixa')}
            className={`px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
              activeTab === 'renda-fixa'
                ? 'bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
            }`}
          >
            <AccountBalanceIcon className="mr-2" />
            Renda Fixa
          </button>
          <button
            onClick={() => setActiveTab('renda-variavel')}
            className={`px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
              activeTab === 'renda-variavel'
                ? 'bg-gradient-to-r from-[#1e3a8a] to-[#1e40af] text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
            }`}
          >
            <ShowChartIcon className="mr-2" />
            Renda Variável
          </button>
        </motion.div>

        {/* Conteúdo da Tab Ativa */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto"
        >
          {/* Header do Tipo de Investimento */}
          <div className={`bg-gradient-to-r ${currentType.color} rounded-2xl p-8 mb-8 text-white shadow-xl`}>
            <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
              <div className="bg-white/20 p-4 rounded-xl backdrop-blur-sm">
                <IconComponent sx={{ fontSize: 60 }} />
              </div>
              <div className="text-center md:text-left flex-1">
                <h2 className="text-3xl md:text-4xl font-bold mb-3">
                  {currentType.title}
                </h2>
                <p className="text-lg md:text-xl opacity-95">
                  {currentType.description}
                </p>
              </div>
            </div>

            {/* Características */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {currentType.characteristics.map((char, idx) => {
                const CharIcon = char.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="bg-white/10 rounded-lg p-4 backdrop-blur-sm"
                  >
                    <CharIcon className="mb-2" />
                    <h4 className="font-bold mb-1">{char.title}</h4>
                    <p className="text-sm opacity-90">{char.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Grid de Produtos Detalhados */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {currentType.products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {product.description}
                </p>

                {/* Grid de Informações */}
                <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Risco</p>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                      product.risk.includes('Baixo')
                        ? 'bg-green-100 text-green-700'
                        : product.risk.includes('Médio')
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {product.risk}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Liquidez</p>
                    <p className="font-semibold text-gray-900">{product.liquidity}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Investimento Mínimo</p>
                    <p className="font-semibold text-gray-900">{product.minInvestment}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Rentabilidade</p>
                    <p className="font-semibold text-gray-900 text-sm">{product.profitability}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Prazo Recomendado</p>
                    <p className="font-semibold text-gray-900 text-sm">{product.term}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Tributação</p>
                    <p className="font-semibold text-gray-900 text-sm">{product.taxation}</p>
                  </div>
                </div>

                {/* Detalhes Importantes */}
                <div className="border-t pt-4">
                  <h4 className="font-bold text-gray-900 mb-3">Pontos Importantes:</h4>
                  <ul className="space-y-2">
                    {product.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start text-sm">
                        <svg
                          className="w-5 h-5 text-[#3b82f6] mt-0.5 mr-2 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-gray-700">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Dica Importante */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 bg-blue-50 border-l-4 border-[#3b82f6] p-6 rounded-lg shadow-md"
          >
            <div className="flex items-start gap-4">
              <div className="text-[#3b82f6] flex-shrink-0 mt-1">
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h5 className="font-bold text-gray-900 mb-2 text-xl">💡 Diversificação é fundamental</h5>
                <p className="text-gray-700 leading-relaxed">
                  A melhor estratégia geralmente combina diferentes tipos de investimentos, equilibrando segurança e rentabilidade de acordo com seu perfil e objetivos. Na Lumo, ajudamos você a construir uma carteira diversificada e alinhada com seus sonhos. Nossa equipe de especialistas está pronta para orientá-lo na escolha dos melhores produtos para sua realidade.
                </p>
                <button className="mt-4 bg-[#3b82f6] text-white px-6 py-3 rounded-lg hover:bg-[#2563eb] transition-colors font-semibold">
                  Fale com um Especialista
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
