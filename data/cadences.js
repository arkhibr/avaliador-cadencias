/**
 * data/cadences.js
 * Fonte única de verdade para cadências Kanban
 * Sem dependências externas. Funciona via file:// sem CORS
 *
 * Inclua este arquivo ANTES de app.js no HTML
 */

var CADENCES = [

  /* ── Nível Enterprise (5) ──────────────────────────────── */
  {
    id: "strategy-review",
    name: "Revisão Estratégica",
    level: "enterprise",
    frequency: "Anual",
    frequencyTag: "Anual",
    participants: [
      "Executivos Sênior",
      "Liderança de Planejamento Estratégico",
      "Gestores de Vendas e Marketing",
      "Gestores de Portfólio",
      "Gestores de Risco",
      "Líderes de Entrega de Serviço",
      "Proprietários de Negócio e Representantes de Clientes"
    ],
    purpose: "Examinar a aptidão atual de mercado dos produtos e" +
      " serviços, revisar posição estratégica, estratégias" +
      " go-to-market, KPIs e capacidades da organização. Avaliar o" +
      " alinhamento entre estratégia e capacidade. Análise de" +
      " identidade corporativa e avaliação de sobrevivência da" +
      " organização.",
    inputs: [
      "Relatórios financeiros e pesquisas de satisfação de clientes",
      "Análise de segmentação de mercado",
      "Avaliação Fit-for-Purpose (adequação ao propósito)",
      "Avaliação de capacidade (da Revisão de Operações)",
      "Inteligência competitiva e sinais de mercado externo"
    ],
    outputs: [
      "Decisões sobre segmentação de mercado, alvo e ações de mercado",
      "Análise de identidade corporativa (Quem somos?)",
      "Avaliação de sobrevivência organizacional",
      "Revisão de estratégia versus capacidade",
      "Alinhamento sobre direção estratégica e prioridades"
    ],
    relatedCadences: [
      "strategic-marketing-review",
      "fitness-review",
      "operations-review"
    ]
  },
  {
    id: "strategic-marketing-review",
    name: "Revisão Estratégica de Marketing",
    level: "enterprise",
    frequency: "Trimestral ou Semestral",
    frequencyTag: "Trimestral",
    participants: [
      "Liderança de Marketing",
      "Gestão de Vendas",
      "Gestores de Produto",
      "Liderança Executiva"
    ],
    purpose: "Avaliar o posicionamento de mercado, o cenário" +
      " competitivo e os segmentos de clientes para orientar a" +
      " direção estratégica dos serviços e produtos da" +
      " organização.",
    inputs: [
      "Dados de pesquisa de mercado",
      "Inteligência competitiva",
      "Análise de segmentos de clientes",
      "Desempenho de vendas",
      "Métricas de marca e posicionamento"
    ],
    outputs: [
      "Posicionamento de mercado atualizado",
      "Ajustes na estratégia de marketing",
      "Oportunidades de mercado identificadas",
      "Insumos para Revisão Estratégica e Revisão de Ajuste ao Propósito"
    ],
    relatedCadences: [
      "strategy-review",
      "fitness-review",
      "flow-review"
    ]
  },
  {
    id: "fitness-review",
    name: "Revisão de Ajuste ao Propósito",
    level: "enterprise",
    frequency: "Mensal ou Trimestral",
    frequencyTag: "Mensal / Trimestral",
    participants: [
      "Gestores de Produto",
      "Gestores de Serviço",
      "Liderança Executiva",
      "Representantes de Clientes"
    ],
    purpose: [
      "<strong>Propósito:</strong>" +
        "<br>• Examinar se um serviço ou produto atende ao propósito" +
        " real do cliente; mapear o 'porquê' da escolha e promover" +
        " Intimidade com o Cliente (Customer Intimacy)",
      "<strong>Dimensões Críticas de Avaliação:</strong>" +
        "<br>• <strong>Design:</strong> verificar se funções e" +
        " características atendem às necessidades do cliente" +
        "<br>• <strong>Implementação:</strong> avaliar qualidade" +
        " não funcional e fidelidade da execução" +
        "<br>• <strong>Entrega de Serviço:</strong> verificar lead" +
        " time, previsibilidade e pontualidade dentro das" +
        " tolerâncias do cliente",
      "<strong>Operacionalização e Decisões:</strong>" +
        "<br>• Converter dados qualitativos (narrativas, pesquisas" +
        " F4P) e quantitativos (KPIs) em decisões estratégicas" +
        " claras" +
        "<br>• Identificar segmentos bem atendidos, excessivamente" +
        " atendidos ou mal atendidos" +
        "<br>• Decidir ampliar presença em segmentos ou desligar" +
        " serviços que não são fit-for-purpose em contexto dado",
      "<strong>Maturidade e Sustentabilidade:</strong>" +
        "<br>• Evitar 'martírio' (satisfazer cliente perdendo dinheiro)" +
        "<br>• Substituir intuição e 'heroísmo' por cultura de" +
        " antecipação" +
        "<br>• Ajustar capacidades do sistema antes de falhas" +
        " críticas" +
        "<br>• Garantir que a organização permaneça relevante," +
        " robusta e capaz de sobreviver a longo prazo em mercados" +
        " competitivos"
    ],
    inputs: [
      "Dados da Revisão de Entrega de Serviço",
      "Métricas de satisfação do cliente",
      "Relatórios de conformidade com SLA",
      "Saídas da Revisão de Operações",
      "Definições de critérios de aptidão"
    ],
    outputs: [
      "Avaliação de aptidão por serviço",
      "Critérios de aptidão revisados",
      "Serviços sinalizados para melhoria ou descontinuação",
      "Insumos para Revisão Estratégica e Revisão de Opções e Comprometimento"
    ],
    relatedCadences: [
      "strategy-review",
      "operations-review",
      "strategic-marketing-review",
      "options-review-commitment",
      "service-delivery-review"
    ]
  },
  {
    id: "operations-review",
    name: "Revisão de Operações",
    level: "enterprise",
    frequency: "Trimestral",
    frequencyTag: "Trimestral",
    participants: [
      "Diretor de Entrega de Serviço ou Vice-Presidente",
      "Gestores de Entrega de Serviço",
      "Gestores de Solicitações de Serviço",
      "Gerentes sênior do PMO",
      "Proprietários de negócio e representantes de clientes",
      "Gerentes de meio-nível funcional",
      "Contribuidores individuais sênior",
      "Gerentes de produto, portfólio e projeto"
    ],
    purpose: [
      "<strong>Mecanismo de Feedback Sistêmico:</strong>" +
        "<br>• Examinar holisticamente o desempenho, capacidade e" +
        " interdependências entre múltiplos produtos e serviços" +
        "<br>• Tratar a empresa como 'sistema de sistemas'" +
        "<br>• Priorizar observação das interações entre serviços," +
        " não avaliá-los isoladamente", 
      "<strong>Exposição de Interdependências:</strong>" +
        "<br>• Identificar como dependências entre equipes impactam" +
        " o fluxo global de valor" +
        "<br>• Questionar quem são os clientes finais e suas" +
        " expectativas reais" +
        "<br>• Alinhar perspectivas de cliente e negócio",
      "<strong>Avaliação de Eficácia e Capacidade:</strong>" +
        "<br>• Verificar se rede de serviços é fit-for-purpose" +
        " (adequada ao propósito)" +
        "<br>• Analisar rigorosamente o equilíbrio entre demanda e" +
        " capacidade disponível" +
        "<br>• Gerir com base em fatos e dados, não percepções",
      "<strong>Promoção de Melhorias Contínuas:</strong>" +
        "<br>• Promover eventos kaizen sugeridos pelos participantes" +
        "<br>• Atribuir oportunidades de melhoria com responsabilidade" +
        " executiva clara" +
        "<br>• Transformar a cultura organizacional para consciência" +
        " de negócio",
      "<strong>Gestão de Riscos Sistêmicos:</strong>" +
        "<br>• Identificar riscos extremos (cauda) em distribuição de" +
        " lead time" +
        "<br>• Garantir congruência entre operações e objetivos de" +
        " negócio" +
        "<br>• Fornecer subsídios para Revisão de Riscos",
      "<strong>Promoção de Unidade e Maturidade:</strong>" +
        "<br>• Desestimular otimizações locais egoístas entre silos" +
        "<br>• Promover colaboração e alinhamento (Einheit)" +
        "<br>• Preparar terreno para práticas avançadas e organização" +
        " orientada a serviços"
    ],
    inputs: [
      "Achados resumidos das Revisões de Entrega de Serviço",
      "Achados resumidos das Revisões de Solicitação de Serviço",
      "Informações de desempenho de negócio da Revisão Estratégica",
      "Mapas de dependências entre equipes e serviços",
      "Estatus de iniciativas de melhoria contínua da Revisão de Riscos"
    ],
    outputs: [
      "Lista de sugestões de melhoria, ações e decisões requeridas",
      "Mudanças necessárias na estratégia e prioridades",
      "Bloqueios entre equipes resolvidos",
      "Alocações de capacidade atualizadas",
      "Impactos dependentes na cauda de risco para distribuição de" +
        " lead time, enviados para Revisão de Riscos"
    ],
    relatedCadences: [
      "strategy-review",
      "risk-review",
      "fitness-review",
      "service-delivery-review"
    ]
  },
  {
    id: "risk-review",
    name: "Revisão de Riscos",
    level: "enterprise",
    frequency: "Mensal",
    frequencyTag: "Mensal",
    participants: [
      "Service Delivery Manager (SDM)",
      "Service Request Manager (SRM)",
      "Diretores e Gerentes de Projeto",
      "Gerentes de Clientes",
      "Gestores de Serviços Dependentes",
      "Representantes de Compliance"
    ],
    purpose: "Compreender e responder a riscos que ameaçam a" +
      " entrega efetiva de produtos e serviços (Revisão de Risco de" +
      " Serviço). Em nível organizacional, compreender e proteger" +
      " contra riscos relacionados a linhas de produto e portfólios" +
      " de serviço, atendendo expectativas de stakeholders e do" +
      " negócio como um todo (Revisão de Risco Organizacional).",
    inputs: [
      "Estatus de problemas e riscos das Revisões de Entrega de" +
        " Serviço anteriores",
      "Estatus de problemas e riscos das Revisões de Solicitação de" +
        " Serviço",
      "Estatus de problemas e riscos das Reuniões de Planejamento de" +
        " Entrega",
      "Sinais regulatórios ou de mercado externo",
      "Descobertas da Revisão de Operações"
    ],
    outputs: [
      "Registro de riscos atualizado com análise de probabilidade e" +
        " impacto",
      "Ações de mitigação definidas e atribuídas",
      "Planos de contingência (correções temporárias, workarounds," +
        " ações de recuperação)",
      "Riscos escalados para Revisão Estratégica",
      "Bloqueios resolvidos comunicados às equipes"
    ],
    relatedCadences: [
      "operations-review",
      "strategy-review",
      "delivery-planning"
    ]
  },

  /* ── Nível Produto / Serviço (6) ───────────────────────── */
  {
    id: "discovery-kanban",
    name: "Refinamento de Opções",
    level: "product-service",
    frequency: "Contínuo",
    frequencyTag: "Contínuo",
    participants: [
      "Product Owners",
      "Analistas de Negócio",
      "UX / Pesquisa",
      "Especialistas de Domínio",
      "Gestores de Serviço"
    ],
    purpose: "Quadro visual contínuo para gestão do trabalho de" +
      " descoberta upstream. Itens representam ideias, opções e" +
      " hipóteses sendo exploradas antes de serem comprometidas" +
      " com o sistema de entrega. Torna o trabalho implícito" +
      " explícito.",
    inputs: [
      "Feedback de clientes e necessidades não atendidas",
      "Inteligência de mercado",
      "Direção estratégica da Revisão Estratégica",
      "Descobertas técnicas e spikes",
      "Propostas de stakeholders"
    ],
    outputs: [
      "Opções priorizadas para Revisão de Opções e Comprometimento",
      "Hipóteses validadas com critérios de aceitação",
      "Opções descartadas com justificativa",
      "Itens refinados prontos para comprometimento"
    ],
    relatedCadences: [
      "options-review-commitment",
      "service-delivery-review",
      "strategy-review",
      "flow-review"
    ]
  },
  {
    id: "options-review-commitment",
    name: "Revisão de Opções e Comprometimento",
    level: "product-service",
    frequency: "Semanal ou Quinzenal",
    frequencyTag: "Semanal / Quinzenal",
    participants: [
      "Product Owner",
      "Gestor de Serviço",
      "Líder Técnico",
      "Stakeholders Principais"
    ],
    purpose: "Decidir quais opções se tornam compromissos e" +
      " quais permanecem como opções, são refinadas, arquivadas" +
      " ou descartadas.",
    inputs: [
      "Itens priorizados no quadro de Refinamento de Opções",
      "Capacidade da equipe e status de WIP",
      "Critérios de aptidão da Revisão de Ajuste ao Propósito",
      "Sinais de demanda dos clientes"
    ],
    outputs: [
      "Itens comprometidos puxados para reabastecimento",
      "Itens adiados devolvidos ao Refinamento de Opções com" +
        " justificativa",
      "Decisões de comprometimento documentadas"
    ],
    relatedCadences: [
      "discovery-kanban",
      "scheduling-replenishment",
      "service-delivery-review",
      "fitness-review"
    ]
  },
  {
    id: "flow-review",
    name: "Revisão de Fluxo",
    level: "product-service",
    frequency: "Semanal ou Quinzenal",
    frequencyTag: "Semanal / Quinzenal",
    participants: [
      "Gestor de Serviço",
      "Líder Técnico",
      "Analista de Fluxo",
      "Product Owner"
    ],
    purpose: "Revisar o fluxo real de trabalho pelo sistema de" +
      " entrega analisando métricas como throughput, lead time," +
      " eficiência de fluxo e WIP. Identifica gargalos, bloqueios" +
      " sistêmicos e oportunidades de melhoria no processo de" +
      " entrega.",
    inputs: [
      "Diagrama de Fluxo Cumulativo (CFD)",
      "Histogramas de lead time e cycle time",
      "Dados de throughput por período",
      "Taxa de bloqueios e impedimentos",
      "Métricas de eficiência de fluxo"
    ],
    outputs: [
      "Gargalos no fluxo identificados",
      "Ajustes nos limites de WIP propostos",
      "Ações de melhoria do fluxo comunicadas",
      "Insumos para Reunião Kanban"
    ],
    relatedCadences: [
      "service-delivery-review",
      "delivery-kanban-daily",
      "strategic-marketing-review",
      "discovery-kanban"
    ]
  },
  {
    id: "service-delivery-review",
    name: "Revisão de Entrega de Serviço",
    level: "product-service",
    frequency: "Semanal",
    frequencyTag: "Semanal",
    participants: [
      "Service Delivery Manager",
      "Service Request Manager Correspondente",
      "Representantes de Equipes de Entrega",
      "Clientes e Stakeholders Externos (se necessário)"
    ],
    purpose: "Examinar e melhorar a efetividade de um serviço" +
      " selecionado. Comparar a capacidade atual de entrega de" +
      " serviço com as expectativas do cliente. Identificar" +
      " oportunidades de melhoria e definir ações para aumentar a" +
      " conformidade com critérios de aptidão.",
    inputs: [
      "Progresso e dados de desempenho do serviço",
      "Feedback das Reuniões Kanban diárias",
      "Decisões tomadas nas Revisões de Operações e Revisões de Riscos",
      "Métricas de entrega (throughput, lead time, taxa de falha)",
      "Dados de conformidade com SLA"
    ],
    outputs: [
      "Comparação de capacidade atual versus expectativas do cliente",
      "Relatório de saúde do serviço",
      "Ações de melhoria identificadas e atribuídas à equipe",
      "Escalações para Revisão de Operações ou Revisão de Riscos",
      "Feedback preparado para Revisão de Operações",
      "Atualizações de comunicação com clientes"
    ],
    relatedCadences: [
      "operations-review",
      "risk-review",
      "scheduling-replenishment",
      "delivery-kanban-daily",
      "fitness-review"
    ]
  },
  {
    id: "scheduling-replenishment",
    name: "Reunião de Reabastecimento",
    level: "product-service",
    frequency: "Semanal ou Quinzenal",
    frequencyTag: "Semanal",
    participants: [
      "Cliente",
      "Tomadores de Decisão",
      "Stakeholders Relevantes de Negócio",
      "Service Delivery Manager",
      "Equipe de Entrega"
    ],
    purpose: "Decidir, junto com o cliente e stakeholders de" +
      " negócio, quais solicitações de trabalho selecionar para o" +
      " próximo período. Este é o ponto em que o cliente se" +
      " compromete em querer o resultado do trabalho solicitado, e" +
      " a equipe de serviço se compromete em entregar dentro das" +
      " expectativas do cliente.",
    inputs: [
      "Identificar quais solicitações estão disponíveis e precisam" +
        " ser discutidas",
      "Dados e informações necessários para a reunião (dados" +
        " relacionados ao serviço)",
      "Status de solicitações já elaboradas (analisadas/sintetizadas)",
      "Capacidade da equipe e status de WIP"
    ],
    outputs: [
      "Selecionar solicitações e puxá-las para a coluna 'Selecionado" +
        " para Entrega' do sistema kanban",
      "Compromissos do cliente e da equipe de serviço registrados",
      "Decisões de reabastecimento documentadas",
      "Quadro atualizado com novos itens selecionados"
    ],
    relatedCadences: [
      "options-review-commitment",
      "delivery-kanban-daily",
      "service-delivery-review"
    ]
  },
  {
    id: "delivery-kanban-daily",
    name: "Reunião Kanban",
    level: "product-service",
    frequency: "Diário",
    frequencyTag: "Diário",
    participants: [
      "Todos os membros da equipe de entrega",
      "Service Delivery Manager / Team Lead"
    ],
    purpose: "Promover uma conversa colaborativa sobre o status" +
      " do trabalho, impedimentos no fluxo de trabalho e problemas" +
      " no processo emergente (como sobrecarga de indivíduos)." +
      " Definir ações apropriadas para resolver os problemas" +
      " identificados. Em ML2 (Reunião Kanban), envolve" +
      " equipes em conversas sobre filas entre estágios e problemas" +
      " que afetam o fluxo.",
    inputs: [
      "Quadro Kanban atualizado refletindo o status real dos itens" +
        " de trabalho",
      "Itens bloqueados ou parados",
      "Itens próximos de violação de SLA",
      "Novas informações que afetam o WIP"
    ],
    outputs: [
      "Coordenação de atividades dentro da equipe",
      "Identificação e resolução de problemas (atrasos, problemas" +
        " técnicos, falta de informações, etc.)",
      "Progresso na conclusão de itens de trabalho",
      "Escalações identificadas para Revisão de Entrega de Serviço",
      "Impedimentos sinalizados"
    ],
    relatedCadences: [
      "scheduling-replenishment",
      "delivery-planning",
      "service-delivery-review",
      "flow-review"
    ]
  },
  {
    id: "delivery-planning",
    name: "Reunião de Planejamento de Entrega",
    level: "product-service",
    frequency: "Semanal",
    frequencyTag: "Semanal",
    participants: [
      "Service Delivery Manager",
      "Especialistas Técnicos",
      "Gerentes para tomar decisões rapidamente",
      "Aqueles que recebem e aceitam a entrega",
      "Qualquer um envolvido na logística de entrega",
      "Stakeholders Downstream"
    ],
    purpose: "Planejar e comprometer tanto resultados quanto data" +
      " de entrega ao cliente. A organização de entrega se" +
      " compromete em liberar trabalho concludente para aceitar e" +
      " entregar em data de entrega específica. Coordena" +
      " comunicações sobre o que será entregue e quando.",
    inputs: [
      "Revisar o estado de itens de trabalho potencialmente" +
        " disponíveis para entrega",
      "Métricas de fluxo e previsões probabilísticas (Monte Carlo)",
      "Expectativas de entrega dos clientes",
      "Feedback das Revisões de Risco de Serviço para avaliar impactos" +
        " na entrega"
    ],
    outputs: [
      "Decisão final sobre quais itens de trabalho comprometer para" +
        " entrega",
      "Previsão de entrega comunicada",
      "Datas de comprometimento confirmadas ou revisadas",
      "Escalações para Reunião de Planejamento de Entrega",,
      "Compromissos de entrega atualizados no quadro"
    ],
    relatedCadences: [
      "scheduling-replenishment",
      "delivery-kanban-daily",
      "risk-review"
    ]
  }
];

/* Mapa rápido para lookup por ID */
var CADENCE_MAP = {};
CADENCES.forEach(function (c) {
  CADENCE_MAP[c.id] = c;
});
