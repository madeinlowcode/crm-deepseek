// Estrutura de Dados Mockados para o MVP do CRM
// Arquivo para simular dados durante desenvolvimento

export const mockData = {
  // Usuários do sistema
  users: [
    {
      id: 1,
      name: "Carlos Silva",
      email: "carlos@colchoesconforto.com",
      role: "vendedor",
      status: "available",
      max_concurrent_leads: 5,
      avatar: "/avatars/carlos.jpg"
    },
    {
      id: 2,
      name: "Roberto Santos",
      email: "roberto@techsolutions.com",
      role: "gestor",
      status: "available",
      max_concurrent_leads: 10,
      avatar: "/avatars/roberto.jpg"
    },
    {
      id: 3,
      name: "Dra. Ana Costa",
      email: "ana@clinicasorriso.com",
      role: "vendedor",
      status: "busy",
      max_concurrent_leads: 3,
      avatar: "/avatars/ana.jpg"
    }
  ],

  // Leads - Dados principais do sistema
  leads: generateMockLeads(50),

  // Agendamentos
  appointments: generateMockAppointments(20),

  // Mensagens
  messages: generateMockMessages(200),

  // Configurações do sistema
  settings: {
    company_name: "Empresa Demo",
    timezone: "America/Sao_Paulo",

    // Sequências de follow-up (horas após evento)
    follow_up_sequences: {
      follow_up_1: [24, 48, 72],    // Não qualificados
      follow_up_2: [24, 72, 168]    // Não compraram
    },

    // Configurações de qualificação
    qualification: {
      hot_threshold: 80,
      warm_threshold: 50,
      cold_threshold: 20
    },

    // Templates de mensagem
    message_templates: [
      {
        id: 1,
        name: "Saudação Inicial",
        content: "Olá {nome}! Obrigado pelo seu interesse. Como posso ajudá-lo hoje?"
      },
      {
        id: 2,
        name: "Follow-up 1",
        content: "Oi {nome}, tudo bem? Vi que você demonstrou interesse em nossos produtos. Posso tirar alguma dúvida?"
      },
      {
        id: 3,
        name: "Agendamento",
        content: "Perfeito {nome}! Vou agendar uma demonstração para você no dia {data} às {hora}. Confirma?"
      }
    ]
  }
};

// Funções auxiliares para gerar dados mockados

function generateMockLeads(count = 50) {
  const stages = [
    "novo_lead",
    "follow_up_1",
    "atendimento_humano",
    "follow_up_2",
    "venda_realizada",
    "finalizado"
  ];

  const origins = ["anuncio", "indicacao", "site", "redes_sociais", "evento"];
  const names = [
    "João Silva", "Maria Santos", "Pedro Oliveira", "Ana Costa", "Carlos Lima",
    "Fernanda Rocha", "Ricardo Almeida", "Juliana Pereira", "Marcos Souza", "Patricia Ferreira"
  ];

  const leads = [];

  for (let i = 1; i <= count; i++) {
    const randomStage = stages[Math.floor(Math.random() * stages.length)];
    const randomOrigin = origins[Math.floor(Math.random() * origins.length)];
    const randomName = names[Math.floor(Math.random() * names.length)];

    // Data de criação aleatória nos últimos 30 dias
    const createdDate = new Date();
    createdDate.setDate(createdDate.getDate() - Math.floor(Math.random() * 30));

    // Score de qualificação baseado no estágio
    let qualificationScore;
    switch(randomStage) {
      case "novo_lead":
        qualificationScore = Math.floor(Math.random() * 100);
        break;
      case "atendimento_humano":
        qualificationScore = Math.floor(Math.random() * 30) + 70; // 70-100
        break;
      case "venda_realizada":
        qualificationScore = 100;
        break;
      default:
        qualificationScore = Math.floor(Math.random() * 50) + 30; // 30-80
    }

    leads.push({
      id: i,
      name: randomName,
      phone: `+55119${Math.floor(Math.random() * 90000000) + 10000000}`,
      email: `${randomName.toLowerCase().replace(' ', '.')}@gmail.com`,
      origin: randomOrigin,
      stage: randomStage,
      qualification_score: qualificationScore,
      assigned_to: randomStage === "atendimento_humano" ? Math.floor(Math.random() * 3) + 1 : null,
      created_at: createdDate.toISOString(),
      stage_updated_at: new Date(createdDate.getTime() + Math.random() * 86400000 * 7).toISOString(),
      last_message: new Date(createdDate.getTime() + Math.random() * 86400000 * 5).toISOString(),
      tags: generateRandomTags()
    });
  }

  return leads;
}

function generateMockAppointments(count = 20) {
  const serviceTypes = ["consulta", "demonstracao", "reuniao", "visita_tecnica"];
  const statuses = ["agendado", "confirmado", "realizado", "cancelado"];

  const appointments = [];

  for (let i = 1; i <= count; i++) {
    const randomService = serviceTypes[Math.floor(Math.random() * serviceTypes.length)];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

    // Data aleatória nos próximos 15 dias
    const appointmentDate = new Date();
    appointmentDate.setDate(appointmentDate.getDate() + Math.floor(Math.random() * 15));
    appointmentDate.setHours(9 + Math.floor(Math.random() * 8), 0, 0, 0); // Horário comercial

    appointments.push({
      id: i,
      lead_id: Math.floor(Math.random() * 50) + 1,
      seller_id: Math.floor(Math.random() * 3) + 1,
      date: appointmentDate.toISOString(),
      service_type: randomService,
      status: randomStatus,
      duration_minutes: 60,
      notes: randomStatus === "realizado" ? "Atendimento realizado com sucesso" : "",
      reminder_sent: Math.random() > 0.5,
      created_at: new Date(appointmentDate.getTime() - 86400000).toISOString() // 1 dia antes
    });
  }

  return appointments;
}

function generateMockMessages(count = 200) {
  const senders = ["lead", "ia", "vendedor"];
  const messageTypes = ["text", "template"];

  const messages = [];

  for (let i = 1; i <= count; i++) {
    const randomSender = senders[Math.floor(Math.random() * senders.length)];
    const randomType = messageTypes[Math.floor(Math.random() * messageTypes.length)];
    const leadId = Math.floor(Math.random() * 50) + 1;

    // Data aleatória baseada no lead
    const lead = mockData.leads.find(l => l.id === leadId);
    const baseDate = new Date(lead?.created_at || new Date());
    const messageDate = new Date(baseDate.getTime() + Math.random() * 86400000 * 10);

    let content;
    if (randomSender === "lead") {
      content = generateLeadMessage();
    } else if (randomSender === "ia") {
      content = generateIAMessage();
    } else {
      content = generateSellerMessage();
    }

    messages.push({
      id: i,
      lead_id: leadId,
      content: content,
      sender: randomSender,
      message_type: randomType,
      timestamp: messageDate.toISOString(),
      status: "delivered",
      template_id: randomType === "template" ? Math.floor(Math.random() * 3) + 1 : null
    });
  }

  return messages;
}

function generateLeadMessage() {
  const messages = [
    "Olá, gostaria de saber mais sobre seus produtos",
    "Qual o preço do seu serviço?",
    "Tem disponibilidade para essa semana?",
    "Poderia me enviar mais informações?",
    "Interessado no que vi no anúncio",
    "Como funciona o agendamento?",
    "Tem alguma promoção?",
    "Preciso urgente do serviço",
    "Pode me ligar para conversarmos?",
    "Obrigado pelas informações"
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}

function generateIAMessage() {
  const messages = [
    "Olá! Sou o assistente virtual. Como posso ajudá-lo?",
    "Posso tirar suas dúvidas sobre nossos produtos",
    "Temos disponibilidade para agendamento essa semana",
    "Posso encaminhar você para um de nossos especialistas",
    "Obrigado pelo seu interesse! Em que posso ajudar?",
    "Temos várias opções que podem atender sua necessidade",
    "Posso agendar uma demonstração para você",
    "Qual horário seria melhor para você?",
    "Vou transferir para um atendente humano",
    "Obrigado pela preferência!"
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}

function generateSellerMessage() {
  const messages = [
    "Olá! Sou o Carlos, como posso ajudá-lo?",
    "Perfeito! Vou agendar para você",
    "Pode me contar mais sobre sua necessidade?",
    "Temos uma promoção especial essa semana",
    "Qual seria o melhor horário para você?",
    "Posso enviar uma proposta detalhada",
    "Obrigado pelo contato!",
    "Vamos agendar uma demonstração?",
    "Tem alguma dúvida específica?",
    "Excelente! Vamos prosseguir com o agendamento"
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}

function generateRandomTags() {
  const allTags = ["urgente", "potencial_alto", "repeticao", "indicacao", "reclamacao", "duvida"];
  const numTags = Math.floor(Math.random() * 3); // 0-2 tags
  const tags = [];

  for (let i = 0; i < numTags; i++) {
    const randomTag = allTags[Math.floor(Math.random() * allTags.length)];
    if (!tags.includes(randomTag)) {
      tags.push(randomTag);
    }
  }

  return tags;
}

// Exportar funções úteis para uso durante desenvolvimento
export const MockAPIService = {
  // Leads
  getLeads: () => mockData.leads,
  getLeadsByStage: (stage) => mockData.leads.filter(lead => lead.stage === stage),
  updateLeadStage: (leadId, newStage) => {
    const lead = mockData.leads.find(l => l.id === leadId);
    if (lead) {
      lead.stage = newStage;
      lead.stage_updated_at = new Date().toISOString();
    }
  },

  // Appointments
  getAppointments: () => mockData.appointments,
  getAppointmentsByDate: (date) => {
    const targetDate = new Date(date).toDateString();
    return mockData.appointments.filter(apt =>
      new Date(apt.date).toDateString() === targetDate
    );
  },

  // Messages
  getMessagesByLead: (leadId) =>
    mockData.messages.filter(msg => msg.lead_id === leadId),

  // Users
  getUsers: () => mockData.users,
  getUserById: (userId) => mockData.users.find(user => user.id === userId),

  // Settings
  getSettings: () => mockData.settings,
  getMessageTemplates: () => mockData.settings.message_templates
};

// Função para inicializar dados no localStorage (para desenvolvimento)
export const initializeMockData = () => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('crm_mock_data', JSON.stringify(mockData));
    console.log('Dados mockados inicializados no localStorage');
  }
};