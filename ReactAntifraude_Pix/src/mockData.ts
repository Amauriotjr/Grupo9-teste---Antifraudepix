// src/mockData.ts

export const mockCliente = {
  id: 1,
  nome: "João da Silva",
  email: "joao.silva@mock.com",
  cpf: "123.456.789-00",
  telefone: "(11) 98765-4321",
  endereco: "Rua Mockada, 123",
  data_cadastro: "2023-01-15T10:00:00Z",
  // Adicione outros campos necessários para o objeto cliente
};

export const mockLoginSuccess = {
  token: "mock-jwt-token-12345",
  cliente: mockCliente,
};

export const mockAnomalias = [
  {
    id: 101,
    protocolo: "ANOMALIA-20240101-001",
    data_ocorrencia: "2024-01-01T14:30:00Z",
    valor: 550.00,
    descricao: "Transferência de alto valor para nova conta.",
    status: "Em Análise",
    tipo: "Alto Valor",
    conta_destino: "0001-9",
    agencia_destino: "1234",
    banco_destino: "Banco Mock",
    nome_destino: "Maria Mockada",
    cpf_destino: "987.654.321-00",
  },
  {
    id: 102,
    protocolo: "ANOMALIA-20240102-002",
    data_ocorrencia: "2024-01-02T09:15:00Z",
    valor: 15.50,
    descricao: "Múltiplas transferências de baixo valor em curto período.",
    status: "Arquivada",
    tipo: "Frequência",
    conta_destino: "0002-8",
    agencia_destino: "5678",
    banco_destino: "Outro Banco Mock",
    nome_destino: "José Mockado",
    cpf_destino: "111.222.333-44",
  },
  // Adicione mais anomalias conforme necessário
];

export const mockEstatisticas = {
  total_transacoes: 150,
  valor_total_transacoes: 15000.50,
  total_anomalias: mockAnomalias.length,
  anomalias_em_analise: mockAnomalias.filter(a => a.status === "Em Análise").length,
  transacoes_ultimos_7_dias: [
    { dia: "Seg", valor: 1200.00 },
    { dia: "Ter", valor: 850.50 },
    { dia: "Qua", valor: 2100.00 },
    { dia: "Qui", valor: 900.00 },
    { dia: "Sex", valor: 3500.00 },
    { dia: "Sáb", valor: 450.00 },
    { dia: "Dom", valor: 100.00 },
  ],
};

export const mockMedPix = [
  {
    id: 201,
    protocolo: "MEDPIX-20240105-001",
    data_registro: "2024-01-05T11:00:00Z",
    status: "Aberto",
    descricao: "Protocolo de Mediação Pix para contestação de fraude.",
    valor: 1200.00,
    chave_pix: "joao.silva@mock.com",
    tipo_chave: "Email",
    conta_destino: "0003-7",
    agencia_destino: "9012",
    banco_destino: "Banco Mock Central",
    nome_destino: "Empresa Mock Ltda",
    cpf_cnpj_destino: "01.234.567/0001-89",
  },
  {
    id: 202,
    protocolo: "MEDPIX-20240106-002",
    data_registro: "2024-01-06T16:45:00Z",
    status: "Arquivado",
    descricao: "Mediação concluída com sucesso.",
    valor: 50.00,
    chave_pix: "(11) 98765-4321",
    tipo_chave: "Telefone",
    conta_destino: "0004-6",
    agencia_destino: "3456",
    banco_destino: "Banco Mock Regional",
    nome_destino: "Outro Cliente Mock",
    cpf_cnpj_destino: "555.444.333-22",
  },
  // Adicione mais MedPix conforme necessário
];

export const mockMedPixCount = mockMedPix.length;

export const mockClientesPesquisa = [
    { id: 1, nome: "João da Silva", cpf: "123.456.789-00", email: "joao.silva@mock.com" },
    { id: 2, nome: "Maria Mockada", cpf: "987.654.321-00", email: "maria.mockada@mock.com" },
    { id: 3, nome: "José Mockado", cpf: "111.222.333-44", email: "jose.mockado@mock.com" },
    { id: 4, nome: "Ana Mock", cpf: "444.555.666-77", email: "ana.mock@mock.com" },
    // Adicione mais clientes conforme necessário
];

// Função genérica para simular a resposta de uma API
export const mockFetch = async (url: string, options?: RequestInit): Promise<Response> => {
  console.log(`Mocking fetch for URL: ${url}`);
  
  let data: any = {};
  let status = 200;

  if (url.includes("/auth/login")) {
    data = mockLoginSuccess;
  } else if (url.includes("/clientes/") && url.includes("/anomalas")) {
    data = mockAnomalias;
  } else if (url.includes("/clientes/") && url.includes("/estatisticas")) {
    data = mockEstatisticas;
  } else if (url.includes("/medpix/") && url.includes("/count")) {
    data = mockMedPixCount;
  } else if (url.includes("/medpix/protocolo/") && url.includes("/arquivar")) {
    // Simula a resposta de arquivamento
    data = { success: true, message: "MedPix arquivado com sucesso." };
    if (options?.method === 'POST') {
        // Encontra o protocolo na URL e o mocka como arquivado
        const protocolMatch = url.match(/\/medpix\/protocolo\/(.*?)\/arquivar/);
        if (protocolMatch && protocolMatch[1]) {
            const protocolo = protocolMatch[1];
            const medpixItem = mockMedPix.find(m => m.protocolo === protocolo);
            if (medpixItem) {
                medpixItem.status = "Arquivado";
            }
        }
    }
  } else if (url.includes("/medpix/")) {
    data = mockMedPix;
  } else if (url.includes("/clientes/pesquisa")) {
    // Simula a pesquisa de clientes
    const urlParams = new URLSearchParams(url.split('?')[1]);
    const termo = urlParams.get('termo')?.toLowerCase() || '';
    
    if (termo) {
        data = mockClientesPesquisa.filter(cliente => 
            cliente.nome.toLowerCase().includes(termo) || 
            cliente.cpf.includes(termo) || 
            cliente.email.toLowerCase().includes(termo)
        );
    } else {
        data = mockClientesPesquisa;
    }
  } else {
    status = 404;
    data = { error: "Endpoint mockado não encontrado" };
  }

  return new Response(JSON.stringify(data), {
    status: status,
    headers: {
      'Content-Type': 'application/json',
    },
  });
};
