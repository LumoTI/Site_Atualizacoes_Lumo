import { ArrowLeft } from 'lucide-react';

interface PrivacyPolicyProps {
  onBack: () => void;
}

export function PrivacyPolicy({ onBack }: PrivacyPolicyProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-[#3b82f6] hover:text-[#2563eb] transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Voltar</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
            TERMOS DE USO E POLÍTICA DE PRIVACIDADE
          </h1>
          
          <p className="text-xl font-semibold text-gray-800 mb-4">
            LUMO Serviços Financeiros Digitais S.A – INVESTIMENTOS FINANCEIROS
          </p>
          
          <p className="text-gray-600 mb-8">
            Última atualização: 03/11/2025
          </p>

          <div className="space-y-8">
            {/* Section 1 */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                1. IDENTIFICAÇÃO DA EMPRESA
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Lumo Serviços Financeiros Digitais S.A, pessoa jurídica de direito privado, inscrita no CNPJ sob o nº 48.276.593/0001-20, com sede em Av. Brig. Faria Lima, 2179 – Jardim Paulistano, São Paulo – SP, 01452-000, doravante denominada "LUMO", é responsável pela disponibilização de plataforma digital para acesso a serviços e produtos financeiros, conforme descrito neste documento.
              </p>
            </section>

            {/* Section 2 */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                2. NATUREZA DO SERVIÇO
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                A LUMO opera como plataforma de investimentos financeiros, podendo disponibilizar, entre outros:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Acesso a produtos financeiros de terceiros (fundos, renda fixa, títulos públicos, etc.);</li>
                <li>Ferramentas de análise, simulação e educação financeira;</li>
                <li>Ambiente digital para cadastro, consulta e movimentação de recursos;</li>
                <li>Suporte e atendimento ao cliente.</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                A LUMO não garante rentabilidade, atuando como intermediadora autorizada, observando as normas aplicáveis da Comissão de Valores Mobiliários (CVM), Banco Central do Brasil e legislação correlata.
              </p>
            </section>

            {/* Section 3 */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                3. ACEITE E VINCULAÇÃO
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Ao criar uma conta, acessar ou utilizar os serviços, o Usuário declara ter lido, compreendido e aceitado integralmente estes Termos, reconhecendo que eles possuem força legal de contrato eletrônico.
              </p>
            </section>

            {/* Section 4 */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                4. DIREITOS DOS USUÁRIOS
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                O Usuário possui, entre outros, os seguintes direitos:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Acesso gratuito ao contrato e às informações essenciais do serviço;</li>
                <li>Transparência sobre taxas, riscos e características dos produtos financeiros;</li>
                <li>Exercício dos direitos previstos na LGPD (Lei 13.709/18), tais como:
                  <ul className="list-circle list-inside ml-6 mt-2 space-y-1">
                    <li>Confirmação de tratamento de dados;</li>
                    <li>Acesso, correção, portabilidade e eliminação de dados pessoais;</li>
                    <li>Revogação de consentimento quando aplicável;</li>
                  </ul>
                </li>
                <li>Direito de encerramento de conta, mediante solicitação formal.</li>
              </ul>
            </section>

            {/* Section 5 */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                5. DEVERES DOS USUÁRIOS
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                O Usuário se compromete a:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Fornecer informações verdadeiras, completas e atualizadas;</li>
                <li>Manter a confidencialidade de suas credenciais de acesso;</li>
                <li>Utilizar a plataforma de forma lícita, não fraudulenta e compatível com estes Termos;</li>
                <li>Não utilizar a LUMO para lavagem de dinheiro, fraude, ou qualquer ilícito financeiro;</li>
                <li>Informar imediatamente qualquer suspeita de uso indevido de sua conta.</li>
              </ul>
            </section>

            {/* Section 6 */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                6. TRATAMENTO DE DADOS PESSOAIS (LGPD)
              </h2>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">
                6.1 Finalidade do Tratamento
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                A LUMO coleta e trata dados pessoais para:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Identificação e autenticação do Usuário;</li>
                <li>Cumprimento de obrigações regulatórias (CVM, BACEN, COAF);</li>
                <li>Execução dos serviços contratados;</li>
                <li>Prevenção à fraude, segurança e monitoramento;</li>
                <li>Comunicação com o Usuário;</li>
                <li>Análises estatísticas e melhoria da plataforma.</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">
                6.2 Bases Legais Utilizadas (art. 7º LGPD)
              </h3>
              <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-300 mt-4">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">Base Legal</th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">Exemplos de Uso</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3 text-gray-700">Execução de contrato</td>
                      <td className="border border-gray-300 px-4 py-3 text-gray-700">Cadastro, movimentação financeira</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3 text-gray-700">Obrigação legal</td>
                      <td className="border border-gray-300 px-4 py-3 text-gray-700">Normas CVM, COAF, BACEN</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3 text-gray-700">Legítimo interesse</td>
                      <td className="border border-gray-300 px-4 py-3 text-gray-700">Melhorias de sistema, prevenção a fraude</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3 text-gray-700">Consentimento</td>
                      <td className="border border-gray-300 px-4 py-3 text-gray-700">Envio de comunicações de marketing</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">
                6.3 Compartilhamento de Dados
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Os dados poderão ser compartilhados com:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Instituições financeiras e parceiros de investimento;</li>
                <li>Autoridades regulatórias (CVM, BACEN, COAF, Receita Federal);</li>
                <li>Prestadores de tecnologia, hospedagem e análise de dados;</li>
                <li>Somente quando necessário e mediante proteção contratual.</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">
                6.4 Armazenamento e Segurança
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                A LUMO adota medidas técnicas e administrativas para proteção de dados, incluindo:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Criptografia de dados sensíveis;</li>
                <li>Controle de acesso restrito;</li>
                <li>Registro de logs de atividade;</li>
                <li>Políticas internas de segurança e governança.</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                Os dados são armazenados enquanto necessários para cumprimento legal, contratual ou até o fim do tratamento autorizado.
              </p>
            </section>

            {/* Section 7 */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                7. RESPONSABILIDADES
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                A LUMO não é responsável por:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Decisões de investimento tomadas pelo Usuário;</li>
                <li>Perdas financeiras decorrentes de risco de mercado;</li>
                <li>Interrupções temporárias do serviço por manutenção ou força maior;</li>
                <li>Uso indevido da conta por terceiros quando houver negligência do Usuário.</li>
              </ul>
            </section>

            {/* Section 8 */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                8. ENCERRAMENTO DA CONTA
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                O Usuário pode solicitar o encerramento da conta a qualquer momento, desde que:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Não existam investimentos, operações pendentes ou valores em custódia;</li>
                <li>Tenha cumprido todas as obrigações contratuais e legais.</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                A LUMO poderá encerrar contas em caso de fraude, lavagem de dinheiro, ordem judicial ou violação dos Termos.
              </p>
            </section>

            {/* Section 9 */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                9. ALTERAÇÕES DOS TERMOS
              </h2>
              <p className="text-gray-700 leading-relaxed">
                A LUMO poderá atualizar este documento a qualquer momento. O Usuário será informado e o uso contínuo da plataforma implica concordância com a versão revisada.
              </p>
            </section>

            {/* Section 10 */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                10. FORO E LEGISLAÇÃO APLICÁVEL
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Este contrato será regido pelas leis da República Federativa do Brasil.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Fica eleito o foro da Comarca de São Paulo, com renúncia de qualquer outro, para resolver eventuais controvérsias.
              </p>
            </section>
          </div>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <button
              onClick={onBack}
              className="bg-[#3b82f6] text-white px-8 py-3 rounded-lg hover:bg-[#2563eb] transition-colors"
            >
              Voltar ao Início
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
