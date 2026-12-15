<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { BirusHeading, BirusTable, BirusText } from 'birus-ui'
import { useScrollReveal } from '@/composables/useScrollReveal'

useScrollReveal()

const activeSection = ref('quem-somos')
let spyObserver = null

const tocItems = [
  { id: 'quem-somos', label: 'Quem somos' },
  { id: 'a-quem-se-aplica', label: 'A quem se aplica' },
  { id: 'dados-que-tratamos', label: 'Dados que tratamos' },
  { id: 'finalidades', label: 'Finalidades e bases legais' },
  { id: 'teleconsulta', label: 'Teleconsulta' },
  { id: 'inteligencia-artificial', label: 'Inteligência artificial' },
  { id: 'compartilhamento', label: 'Compartilhamento de dados' },
  { id: 'sigilo', label: 'Sigilo profissional' },
  { id: 'sus', label: 'Atendimento pelo SUS' },
  { id: 'programas', label: 'Programas empresariais' },
  { id: 'seguranca', label: 'Segurança da informação' },
  { id: 'incidentes', label: 'Comunicação de incidentes' },
  { id: 'armazenamento', label: 'Armazenamento e transferência' },
  { id: 'criancas', label: 'Crianças e adolescentes' },
  { id: 'seus-direitos', label: 'Seus direitos' },
  { id: 'canal', label: 'Canal de atendimento' },
  { id: 'normas', label: 'Normas de referência' },
  { id: 'alteracoes', label: 'Alterações desta política' },
]

const legalColumns = [
  { key: 'finalidade', label: 'Finalidade' },
  { key: 'dados', label: 'Dados' },
  { key: 'base', label: 'Base legal (LGPD)' },
  { key: 'retencao', label: 'Retenção' },
]

const legalRows = [
  { finalidade: 'Cadastro do paciente e agendamento', dados: 'Identificação e contato', base: 'Art. 7º, V — execução de contrato', retencao: '5 anos após o último atendimento' },
  { finalidade: 'Teleconsulta e conduta clínica', dados: 'Identificação e dados de saúde', base: 'Art. 7º, VIII e art. 11, II, "f" — tutela da saúde', retencao: '20 anos do último registro' },
  { finalidade: 'Registro e guarda do prontuário eletrônico', dados: 'Todo o registro clínico', base: 'Art. 7º, II e art. 11, II, "a" — obrigação legal', retencao: '20 anos do último registro' },
  { finalidade: 'Emissão de prescrição, atestado e solicitação de exames', dados: 'Identificação e dados clínicos', base: 'Art. 7º, II e art. 11, II, "f"', retencao: 'Junto ao prontuário' },
  { finalidade: 'Faturamento a convênios e ao gestor público', dados: 'Identificação, procedimentos, guias', base: 'Art. 7º, II e V; art. 11, II, "a" e "f"', retencao: '5 anos, e 5 anos fiscais' },
  { finalidade: 'Notificação compulsória de agravos', dados: 'Dados de saúde e identificação', base: 'Art. 7º, II e art. 11, II, "a"', retencao: 'Conforme a norma sanitária' },
  { finalidade: 'Proteção da vida em urgência', dados: 'Dados de saúde', base: 'Art. 7º, VII e art. 11, II, "e"', retencao: 'Junto ao prontuário' },
  { finalidade: 'Triagem e apoio à decisão por IA', dados: 'Identificação, dados de saúde e interações', base: 'Art. 7º, VIII e art. 11, II, "f" — sempre sob supervisão humana', retencao: 'Junto ao prontuário' },
  { finalidade: 'Programas de promoção da saúde', dados: 'Identificação, vínculo, dados de saúde e estilo de vida', base: 'Art. 11, II, "f"; art. 7º, V', retencao: '20 anos do último registro' },
  { finalidade: 'Relatórios gerenciais à contratante', dados: 'Dados agregados e anonimizados', base: 'Art. 12 — dado anonimizado não é dado pessoal', retencao: 'Prazo do contrato' },
  { finalidade: 'Desenvolvimento e validação de modelos de IA', dados: 'Dados anonimizados; pessoais apenas em caráter excepcional', base: 'Art. 12 e, quando indispensável, art. 11, I', retencao: 'Enquanto o modelo estiver em uso' },
  { finalidade: 'Verificação de identidade e prevenção à fraude', dados: 'Identificação, imagem facial e dados técnicos', base: 'Art. 7º, II e art. 11, II, "g"', retencao: 'Até 6 meses da verificação' },
  { finalidade: 'Segurança da informação e registros de acesso', dados: 'Dados técnicos', base: 'Art. 7º, II (Marco Civil, art. 15) e IX', retencao: '6 meses, no mínimo' },
  { finalidade: 'Defesa em processo judicial, administrativo ou arbitral', dados: 'Conforme o caso', base: 'Art. 7º, VI e art. 11, II, "d"', retencao: 'Até o trânsito em julgado' },
  { finalidade: 'Pesquisa em saúde', dados: 'Dados anonimizados ou pseudonimizados', base: 'Art. 7º, IV', retencao: 'Prazo do projeto' },
  { finalidade: 'Comunicações, campanhas e pesquisa de satisfação', dados: 'Contato', base: 'Art. 7º, I — consentimento', retencao: 'Até a revogação' },
]

onMounted(() => {
  const sections = document.querySelectorAll('main.csm-prose section[id]')
  if ('IntersectionObserver' in window && sections.length) {
    spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activeSection.value = entry.target.id
          }
        })
      },
      { rootMargin: '-25% 0px -65% 0px' }
    )
    sections.forEach((s) => spyObserver.observe(s))
  }
})

onBeforeUnmount(() => {
  spyObserver?.disconnect()
})
</script>

<template>
  <div>
    <div class="bg-linear-to-br from-[#072642] via-[#0D3B66] to-[#13466D] text-white py-8 px-5 border-b border-white/10">
      <div class="max-w-7xl mx-auto">
        <BirusText class="text-sm text-[#7CC8FF] font-semibold mb-2">Versão 1.0 — 25 de agosto de 2026</BirusText>
        <BirusHeading as="h1" weight="bold" class="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Política de Privacidade
        </BirusHeading>
        <BirusText class="mt-3 text-white/80 max-w-2xl leading-relaxed">
          CSM Saúde e Tecnologia S/A — Leia esta política antes de utilizar o aplicativo, a plataforma de atendimento ou os serviços da CSM Saúde.
        </BirusText>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-5 md:px-10 py-12 flex gap-12 items-start">
      <!-- Índice lateral sticky -->
      <aside
        class="hidden lg:block w-64 shrink-0 sticky"
        style="top: calc(var(--header-height, 80px) + 1.5rem)"
      >
        <p class="text-xs font-semibold uppercase tracking-widest text-[#023155] mb-4">Índice</p>
        <nav class="flex flex-col gap-1">
          <a
            v-for="item in tocItems"
            :key="item.id"
            :href="`#${item.id}`"
            :class="[
              'text-sm py-1 border-l-2 pl-3 transition-all duration-150',
              activeSection === item.id
                ? 'text-[#023155] font-medium border-[#023155]'
                : 'text-gray-500 border-transparent hover:text-[#023155] hover:font-medium hover:border-[#023155]',
            ]"
          >
            {{ item.label }}
          </a>
        </nav>
      </aside>

      <!-- Conteúdo completo -->
      <main class="min-w-0 flex-1 csm-prose max-w-none">
        <section id="quem-somos" data-scroll-offset>
          <h2>1. Quem somos e quem responde pelos seus dados</h2>
          <p>A CSM SAÚDE E TECNOLOGIA S/A, sociedade anônima fechada inscrita no CNPJ/ME sob o nº 59.209.792/0001-51, com sede na Rua Professor Leopoldo Amaral, nº 366, Edifício Empresarial Alto do Parque, Pavimento 1001, Salas 09 e 10, Pituba, Salvador/BA, CEP 41.830-494 ("CSM Saúde", "nós") presta serviços médicos ambulatoriais a distância, por meio de AMO (Atendimento Médico Online) e teleconsulta, e atua como controladora dos dados pessoais tratados na assistência à saúde.</p>
          <p>A CSM Saúde é responsável pela operacionalização dos programas de saúde do grupo CSM, entre os quais o Programa de Atendimento Clínico e o Programa Corpo Saudável, voltado à promoção da saúde, ao controle de peso e ao acompanhamento de condições crônicas.</p>
          <p>Os médicos e demais profissionais de saúde que atuam nos programas o fazem sob a responsabilidade técnica da CSM Saúde. O dever de sigilo profissional é pessoal e indelegável de cada profissional e subsiste após o encerramento do vínculo.</p>
          <p><strong>Governança de inteligência artificial:</strong> nos termos do art. 14, parágrafo único, da Resolução CFM nº 2.454/2026, a CSM Saúde mantém Comissão de IA e Atendimento Médico Online (AMO), sob coordenação médica e subordinada à Direção Técnica Médica.</p>
          <p>O desenvolvimento, a hospedagem e a manutenção do aplicativo e da Plataforma de Atendimento são realizados pela CSM TECNOLOGIA E GESTÃO S/A, CNPJ nº 55.196.025/0001-02, que atua como operadora (arts. 5º, VII, 39 e 42 da LGPD).</p>
          <p>Direção Técnica Médica: Dr. Elias Fernando Miziara, CRM/BA nº 48.159, registro do estabelecimento no CREMEB nº 18.366.</p>
          <p>Encarregado de Proteção de Dados (DPO): Lucas Souza de Azevedo, E-mail: <a href="mailto:dpo@csmtec.com.br">dpo@csmtec.com.br</a>.</p>
        </section>

        <section id="a-quem-se-aplica" data-scroll-offset>
          <h2>2. A quem esta política se aplica</h2>
          <p>Aplica-se a pacientes atendidos por AMO (Atendimento Médico Online) e teleconsulta, a seus responsáveis legais, aos profissionais de saúde que atuam na plataforma e a quem utiliza o aplicativo ou a Plataforma de Atendimento da CSM Saúde.</p>
          <p>Os atendimentos podem ocorrer em caráter particular, por convênio ou plano de saúde, ou no âmbito do Sistema Único de Saúde. As regras específicas do atendimento pelo SUS estão na seção "Atendimento pelo Sistema Único de Saúde".</p>
          <p>Aplica-se, ainda, aos participantes de programas de promoção da saúde contratados por empresas, entidades de classe, operadoras ou instituições de ensino.</p>
        </section>

        <section id="dados-que-tratamos" data-scroll-offset>
          <h2>3. Dados que tratamos</h2>
          <ul>
            <li><strong>Identificação e contato:</strong> nome, nome social, CPF, RG, Cartão Nacional de Saúde (CNS), data de nascimento, sexo e gênero, nome da mãe, endereço, telefone, e-mail e dados do responsável legal.</li>
            <li><strong>Dados de saúde (sensíveis):</strong> queixa e história clínica, sinais e sintomas relatados, hipóteses diagnósticas e diagnósticos, prescrições, atestados, resultados de exames, alergias, medicamentos em uso, comorbidades, histórico de vacinação e a evolução registrada em prontuário.</li>
            <li><strong>Registros da teleconsulta:</strong> data, hora, duração, profissional responsável e o conteúdo clínico anotado em prontuário. O áudio e o vídeo não são gravados, salvo com a sua autorização expressa.</li>
            <li><strong>Dados de agendamento e faturamento:</strong> unidade, profissional, convênio, número da guia, procedimentos realizados e dados de pagamento.</li>
            <li><strong>Dados técnicos e de navegação:</strong> endereço IP, identificador do dispositivo, sistema operacional, versão do aplicativo, registros de acesso e de erro.</li>
            <li><strong>Dados antropométricos, de composição corporal e de estilo de vida:</strong> peso, altura, IMC, circunferências, percentual de gordura e de massa magra, pressão arterial, glicemia capilar e informações sobre alimentação, atividade física, sono, consumo de álcool e tabagismo.</li>
            <li><strong>Dados de dispositivos e aplicativos de terceiros:</strong> quando você autorizar a integração, podemos receber medições de balanças, aparelhos de bioimpedância, monitores de atividade física ou aplicativos de saúde.</li>
            <li><strong>Interações com o assistente de inteligência artificial:</strong> o conteúdo das mensagens, os arquivos anexados, as respostas geradas, a identificação do modelo e da versão utilizados, a data, a hora e o registro da revisão humana.</li>
          </ul>
          <p>Não coletamos dados de saúde além do necessário à finalidade assistencial.</p>
        </section>

        <section id="finalidades" data-scroll-offset>
          <h2>4. Finalidades e bases legais</h2>
          <p>Cada operação de tratamento tem finalidade determinada e base legal própria:</p>
          <div class="my-6">
            <BirusTable :columns="legalColumns" :rows="legalRows" striped />
          </div>
          <p><strong>O seu atendimento não depende de consentimento.</strong> A base legal da assistência é a tutela da saúde, prevista no art. 11, II, "f", da LGPD. Pedimos consentimento apenas para finalidades acessórias, e a sua recusa não afeta em nada o seu atendimento.</p>
        </section>

        <section id="teleconsulta" data-scroll-offset>
          <h2>5. Teleconsulta</h2>
          <p>O atendimento a distância observa a Resolução CFM nº 2.314/2022. Antes do início, você é informado sobre as limitações da modalidade e manifesta consentimento específico, que fica registrado em prontuário.</p>
          <p>A transmissão de áudio e vídeo é criptografada. Como regra, não gravamos a teleconsulta. A gravação só ocorre com a sua autorização expressa e específica, hipótese em que o arquivo integra o prontuário e segue o prazo de guarda de 20 anos.</p>
          <p>O médico pode, a seu critério técnico, interromper o atendimento a distância e indicar consulta presencial quando entender que a modalidade não é adequada ao seu caso.</p>
          <p>As prescrições, atestados e solicitações de exames são emitidos em meio eletrônico, com assinatura digital do médico, nos termos da Lei nº 14.063/2020.</p>
          <p><strong>A plataforma não se destina a urgências e emergências.</strong> Em caso de urgência, procure imediatamente um serviço de pronto atendimento ou acione o SAMU pelo telefone 192.</p>
        </section>

        <section id="inteligencia-artificial" data-scroll-offset>
          <h2>6. Inteligência artificial no seu cuidado</h2>
          <p>A CSM Saúde utiliza sistemas de IA como apoio ao cuidado, especialmente para orientar o agendamento, coletar informações preliminares, organizar dados clínicos para o profissional e oferecer conteúdo educativo.</p>
          <p><strong>A inteligência artificial não substitui o médico.</strong> Os sistemas de IA atuam exclusivamente como ferramenta de apoio. A decisão sobre diagnóstico, prognóstico, prescrição e conduta é sempre do médico.</p>
          <p><strong>Informação e recusa.</strong> Você será informado sempre que a IA for utilizada como apoio relevante ao seu cuidado. Você pode recusar o uso da IA e optar pelo atendimento exclusivamente humano, sem qualquer prejuízo.</p>
          <p><strong>Vedações.</strong> É vedada a comunicação de diagnóstico ou decisão terapêutica pela IA sem mediação humana. A IA não emite prescrição, atestado ou laudo, e não é utilizada para negar, restringir ou retardar atendimento.</p>
          <p><strong>Uso dos seus dados para treinar modelos.</strong> Como regra, não utilizamos os seus dados pessoais para treinar modelos de IA. Esse uso ocorre apenas com dados anonimizados (art. 12 da LGPD) ou mediante consentimento específico, revogável a qualquer tempo.</p>
        </section>

        <section id="compartilhamento" data-scroll-offset>
          <h2>7. Compartilhamento de dados</h2>
          <p>Compartilhamos seus dados apenas quando necessário e no limite da finalidade:</p>
          <ul>
            <li>com o médico responsável pelo seu atendimento e com a equipe assistencial;</li>
            <li>com laboratórios e serviços de apoio diagnóstico;</li>
            <li>com a operadora de plano de saúde, para autorização e faturamento;</li>
            <li>com o gestor público de saúde, nos atendimentos pelo SUS;</li>
            <li>com a CSM Tecnologia, na qualidade de operadora;</li>
            <li>com os fornecedores de infraestrutura em nuvem e de modelos de IA;</li>
            <li>com a empresa contratante de programa de saúde, exclusivamente em formato agregado e anonimizado;</li>
            <li>com autoridades sanitárias e judiciárias, em cumprimento de obrigação legal ou de ordem judicial.</li>
          </ul>
          <p><strong>Não vendemos dados pessoais.</strong> É vedada a comunicação ou o uso compartilhado de dados de saúde para obtenção de vantagem econômica, nos termos do art. 11, §4º, da LGPD.</p>
        </section>

        <section id="sigilo" data-scroll-offset>
          <h2>8. Sigilo profissional</h2>
          <p>Os dados clínicos estão protegidos por sigilo médico de caráter permanente, que não se extingue com o fim do atendimento nem com a morte do paciente. Sua violação configura o crime do art. 154 do Código Penal e infração ética.</p>
          <p>O acesso ao prontuário é restrito, nominal e registrado em log de auditoria, limitado aos profissionais envolvidos no seu cuidado e ao pessoal técnico estritamente necessário à manutenção do sistema.</p>
        </section>

        <section id="sus" data-scroll-offset>
          <h2>9. Atendimento pelo Sistema Único de Saúde</h2>
          <p>Quando o atendimento for prestado no âmbito do SUS, aplicam-se adicionalmente as regras desta seção.</p>
          <p><strong>Identificação:</strong> o Cartão Nacional de Saúde (CNS) é dado obrigatório para o registro do atendimento.</p>
          <p><strong>Registro de produção:</strong> os atendimentos realizados são informados ao gestor municipal ou estadual de saúde nos sistemas oficiais de informação. Esse envio decorre de obrigação legal e não depende do seu consentimento.</p>
          <p><strong>Notificação compulsória:</strong> a identificação de doença ou agravo constante da Lista Nacional de Notificação Compulsória obriga a comunicação à vigilância epidemiológica, independentemente de consentimento.</p>
        </section>

        <section id="programas" data-scroll-offset>
          <h2>10. Programas de saúde contratados por empresas e instituições</h2>
          <p><strong>Adesão voluntária.</strong> A participação no programa é facultativa. A recusa em aderir não pode gerar qualquer consequência na sua relação de trabalho, associativa ou acadêmica.</p>
          <p><strong>O que a contratante não recebe.</strong> A contratante não tem acesso ao seu prontuário, a diagnósticos, a resultados de exames, ao conteúdo de consultas ou a qualquer informação que permita identificá-lo individualmente.</p>
          <p><strong>O que a contratante recebe.</strong> A contratante recebe relatórios agregados e anonimizados, com indicadores populacionais do programa. Os relatórios não são segmentados em recortes com menos de 20 participantes.</p>
          <p><strong>Término do vínculo.</strong> O encerramento do seu vínculo com a contratante encerra o seu acesso ao programa, mas não autoriza a eliminação do prontuário, que permanece sob a guarda da CSM Saúde pelo prazo legal.</p>
        </section>

        <section id="seguranca" data-scroll-offset>
          <h2>11. Segurança da informação</h2>
          <p>Adotamos as medidas técnicas e administrativas previstas no art. 46 da LGPD, entre elas: criptografia dos dados em trânsito e em repouso, controle de acesso por perfil e menor privilégio, autenticação em dois fatores para acessos administrativos, segregação de ambientes, registro de auditoria de acesso ao prontuário, backup com teste periódico de restauração e gestão de vulnerabilidades.</p>
        </section>

        <section id="incidentes" data-scroll-offset>
          <h2>12. Comunicação de incidentes</h2>
          <p>Na ocorrência de incidente de segurança que possa acarretar risco ou dano relevante, comunicaremos o fato à Autoridade Nacional de Proteção de Dados e aos titulares afetados no prazo de 3 (três) dias úteis contados do conhecimento, nos termos do art. 48 da LGPD e da Resolução CD/ANPD nº 15/2024.</p>
        </section>

        <section id="armazenamento" data-scroll-offset>
          <h2>13. Armazenamento e transferência internacional</h2>
          <p>Os dados de saúde são armazenados preferencialmente em território nacional. Eventual transferência internacional observará o art. 33 da LGPD, amparada em decisão de adequação da ANPD ou em cláusulas contratuais padrão por ela aprovadas.</p>
          <p>Quando o processamento por fornecedor de IA ocorrer fora do país, limitamos o envio ao mínimo necessário, adotamos pseudonimização sempre que tecnicamente viável e vedamos contratualmente a retenção dos dados pelo fornecedor.</p>
        </section>

        <section id="criancas" data-scroll-offset>
          <h2>14. Crianças, adolescentes e pessoas incapazes</h2>
          <p>O cadastro de pacientes menores de 18 anos ou incapazes é realizado pelo responsável legal, de quem é colhido o consentimento específico e destacado quando exigível, na forma do art. 14 da LGPD.</p>
          <p><strong>Sigilo do adolescente.</strong> Nos termos do ECA e das normas éticas médicas, o conteúdo do atendimento de adolescente com capacidade de autodeterminação pode ser mantido em sigilo perante os responsáveis legais, ressalvadas as situações de risco à vida ou à saúde.</p>
        </section>

        <section id="seus-direitos" data-scroll-offset>
          <h2>15. Seus direitos</h2>
          <p>Nos termos dos arts. 17 a 22 da LGPD, você pode solicitar: confirmação da existência de tratamento; acesso aos seus dados e ao seu prontuário; correção de dados incompletos, inexatos ou desatualizados; anonimização, bloqueio ou eliminação; portabilidade; eliminação dos dados tratados com base em consentimento; revogação do consentimento; oposição a tratamento; e revisão de decisões automatizadas.</p>
          <p><strong>Limite ao direito de eliminação:</strong> o prontuário deve ser conservado por 20 anos contados do último registro, por determinação legal, e não pode ser eliminado a pedido do paciente.</p>
          <p>Responderemos em até 15 (quinze) dias, na forma do art. 19, II, da LGPD.</p>
        </section>

        <section id="canal" data-scroll-offset>
          <h2>16. Canal de atendimento</h2>
          <p>Encarregado de Proteção de Dados: Lucas Souza de Azevedo, E-mail: <a href="mailto:dpo@csmtec.com.br">dpo@csmtec.com.br</a>.</p>
          <p>Correspondência: Rua Professor Leopoldo Amaral, nº 366, Edifício Empresarial Alto do Parque, Pavimento 1001, Salas 09 e 10, Pituba, Salvador/BA, CEP 41.830-494, aos cuidados do Encarregado de Proteção de Dados.</p>
          <p>Você pode também apresentar reclamação diretamente à Autoridade Nacional de Proteção de Dados, em <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer">www.gov.br/anpd</a>.</p>
        </section>

        <section id="normas" data-scroll-offset>
          <h2>17. Normas de referência</h2>
          <p>Esta Política observa, entre outras normas: a Lei nº 13.709/2018 (LGPD); a Lei nº 12.965/2014 (Marco Civil da Internet); a Lei nº 14.510/2022 e a Resolução CFM nº 2.314/2022 (telessaúde e teleconsulta); a Resolução CFM nº 2.454/2026 (inteligência artificial na medicina); a Lei nº 13.787/2018 e a Resolução CFM nº 1.821/2007 (prontuário eletrônico); a Lei nº 14.063/2020 (assinaturas eletrônicas); a Lei nº 8.069/1990 (ECA); e as Resoluções CD/ANPD nº 15/2024 e nº 19/2024.</p>
        </section>

        <section id="alteracoes" data-scroll-offset>
          <h2>18. Alterações desta política</h2>
          <p>Esta Política pode ser alterada a qualquer tempo. A versão vigente estará sempre disponível no aplicativo e na Plataforma de Atendimento, com indicação da data. Alterações relevantes serão comunicadas previamente e, quando cabível, exigirão novo aceite.</p>
          <p>Versão 1.0 — vigente a partir de 25 de agosto de 2026.</p>
        </section>
      </main>
    </div>
  </div>
</template>
