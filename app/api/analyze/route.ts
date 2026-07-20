import { GoogleGenAI, Type } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';

let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error('A variável de ambiente GEMINI_API_KEY não está configurada.');
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Heurística local de segurança para análise de sentimento e classificação política
function runHeuristicAnalysis(text: string) {
  const lower = text.toLowerCase().trim();

  let classificacao: 'Apoio' | 'Crítica Administrativa' | 'Ataque Ideológico' | 'Neutro/Spam' | 'Dúvida/Solicitação' = 'Neutro/Spam';
  let sentimento: 'Positivo' | 'Negativo' | 'Neutro' = 'Neutro';
  let espectro_identificado: 'Direita/PL' | 'Esquerda/PT' | 'Centro/Aliado' | 'Não Identificado' = 'Não Identificado';
  let tema_principal = 'Nacional';
  let alerta_crise = false;
  let resumo = 'Interação geral do usuário.';

  // Detectar alerta de crise grave
  if (
    lower.includes('ameaça') ||
    lower.includes('matar') ||
    lower.includes('morte') ||
    lower.includes('negligência') ||
    lower.includes('morreu') ||
    lower.includes('roubo') ||
    lower.includes('corrupção') ||
    lower.includes('ladrão') ||
    lower.includes('ladrao') ||
    lower.includes('propina') ||
    lower.includes('desvio')
  ) {
    alerta_crise = true;
  }

  // Detectar spam / robôs
  if (
    lower.includes('seguidores') ||
    lower.includes('ganhe') ||
    lower.includes('renda extra') ||
    lower.includes('ganhar dinheiro') ||
    lower.includes('compre') ||
    lower.includes('vendas') ||
    lower.includes('link na bio') ||
    lower.includes('promoção') ||
    lower.includes('lucros') ||
    lower.includes('vagas abertas')
  ) {
    classificacao = 'Neutro/Spam';
    sentimento = 'Neutro';
    espectro_identificado = 'Não Identificado';
    tema_principal = 'Spam';
    resumo = 'Comentário suspeito ou spam de robô automatizado.';
    return { classificacao, sentimento, espectro_identificado, tema_principal, alerta_crise, resumo };
  }

  // Detectar Dúvida / Solicitação
  if (
    lower.includes('como faço') ||
    lower.includes('como faco') ||
    lower.includes('como cadastrar') ||
    lower.includes('quando vai') ||
    lower.includes('qual a data') ||
    lower.includes('agenda') ||
    lower.includes('evento') ||
    lower.includes('edital') ||
    lower.includes('crédito') ||
    lower.includes('credito') ||
    lower.includes('bandes') ||
    lower.includes('aderes') ||
    lower.includes('perguntar') ||
    lower.includes('dúvida') ||
    lower.includes('duvida')
  ) {
    classificacao = 'Dúvida/Solicitação';
    sentimento = 'Neutro';
    espectro_identificado = 'Não Identificado';
    if (lower.includes('bandes') || lower.includes('crédito') || lower.includes('credito')) {
      tema_principal = 'Economia';
      resumo = 'Dúvida sobre financiamento ou linhas de crédito do Bandes.';
    } else if (lower.includes('edital') || lower.includes('proeti')) {
      tema_principal = 'Educação';
      resumo = 'Solicitação de informações sobre editais educacionais estaduais.';
    } else {
      tema_principal = 'Agenda';
      resumo = 'Dúvida legítima do cidadão sobre cronogramas ou ações do governo.';
    }
    return { classificacao, sentimento, espectro_identificado, tema_principal, alerta_crise, resumo };
  }

  // Detectar Ataque Ideológico
  if (
    lower.includes('faz o l') ||
    lower.includes('lula') ||
    lower.includes('comunista') ||
    lower.includes('taxador') ||
    lower.includes('taxa') ||
    lower.includes('imposto') ||
    lower.includes('taxar') ||
    lower.includes('icms') ||
    lower.includes('puxadinho') ||
    lower.includes('comunismo') ||
    lower.includes('bolsonaro') ||
    lower.includes('mito') ||
    lower.includes('pl') ||
    lower.includes('direita') ||
    lower.includes('tarcisio') ||
    lower.includes('tarcísio') ||
    lower.includes('pt') ||
    lower.includes('esquerda') ||
    lower.includes('privatização') ||
    lower.includes('privatizar') ||
    lower.includes('patrão') ||
    lower.includes('burguês') ||
    lower.includes('burgues') ||
    lower.includes('elite')
  ) {
    classificacao = 'Ataque Ideológico';
    sentimento = 'Negativo';
    
    if (
      lower.includes('faz o l') ||
      lower.includes('lula') ||
      lower.includes('pt') ||
      lower.includes('comunista') ||
      lower.includes('comunismo') ||
      lower.includes('taxa') ||
      lower.includes('taxador') ||
      lower.includes('imposto') ||
      lower.includes('icms')
    ) {
      espectro_identificado = 'Direita/PL';
      tema_principal = 'Impostos';
      resumo = 'Crítica político-ideológica de direita associando o MDB ao PT ou reclamando de taxação.';
    } else if (
      lower.includes('privatização') ||
      lower.includes('privatizar') ||
      lower.includes('elite') ||
      lower.includes('patrão') ||
      lower.includes('burguês')
    ) {
      espectro_identificado = 'Esquerda/PT';
      tema_principal = 'Privatização';
      resumo = 'Crítica de esquerda acusando o governo de governar para as elites ou privatizar estatais.';
    } else {
      espectro_identificado = 'Direita/PL';
      tema_principal = 'Ideologia';
      resumo = 'Ataque focado na polarização política e no cenário para 2026.';
    }
    return { classificacao, sentimento, espectro_identificado, tema_principal, alerta_crise, resumo };
  }

  // Detectar Crítica Administrativa
  if (
    lower.includes('asfalto') ||
    lower.includes('buraco') ||
    lower.includes('buracos') ||
    lower.includes('estrada') ||
    lower.includes('rodovia') ||
    lower.includes('es-') ||
    lower.includes('hospital') ||
    lower.includes('saude') ||
    lower.includes('saúde') ||
    lower.includes('segurança') ||
    lower.includes('policia') ||
    lower.includes('policiamento') ||
    lower.includes('assalto') ||
    lower.includes('roubo') ||
    lower.includes('transito') ||
    lower.includes('trânsito') ||
    lower.includes('obras') ||
    lower.includes('periferia') ||
    lower.includes('manguinhos') ||
    lower.includes('es-010') ||
    lower.includes('es010') ||
    lower.includes('vix') ||
    lower.includes('serra') ||
    lower.includes('cariacica') ||
    lower.includes('vila velha')
  ) {
    classificacao = 'Crítica Administrativa';
    sentimento = 'Negativo';
    espectro_identificado = 'Não Identificado';
    
    if (lower.includes('hospital') || lower.includes('saude') || lower.includes('saúde')) {
      tema_principal = 'Saúde';
      resumo = 'Reclamação legítima sobre as condições ou atendimento em hospitais do ES.';
    } else if (lower.includes('segurança') || lower.includes('policia') || lower.includes('policiamento') || lower.includes('assalto')) {
      tema_principal = 'Segurança';
      resumo = 'Crítica sobre o aumento da criminalidade ou falta de policiamento nos municípios.';
    } else {
      tema_principal = 'Infraestrutura';
      resumo = 'Reclamação sobre buracos, pavimentação ou problemas em rodovias estaduais capixabas.';
    }
    return { classificacao, sentimento, espectro_identificado, tema_principal, alerta_crise, resumo };
  }

  // Detectar Apoio
  if (
    lower.includes('parabens') ||
    lower.includes('parabéns') ||
    lower.includes('sucesso') ||
    lower.includes('ótimo') ||
    lower.includes('otimo') ||
    lower.includes('excelente') ||
    lower.includes('tamo junto') ||
    lower.includes('tmj') ||
    lower.includes('parceria') ||
    lower.includes('avante') ||
    lower.includes('orgulho') ||
    lower.includes('abraço') ||
    lower.includes('abraco') ||
    lower.includes('grande ricardo') ||
    lower.includes('gestão') ||
    lower.includes('gestao') ||
    lower.includes('trabalho') ||
    lower.includes('maravilha') ||
    lower.includes('obrigado') ||
    lower.includes('parceria de sucesso')
  ) {
    classificacao = 'Apoio';
    sentimento = 'Positivo';
    espectro_identificado = (lower.includes('casagrande') || lower.includes('governo') || lower.includes('ferraço') || lower.includes('mdb')) ? 'Centro/Aliado' : 'Não Identificado';
    
    if (lower.includes('asfalto') || lower.includes('obra') || lower.includes('rodovia')) {
      tema_principal = 'Infraestrutura';
      resumo = 'Elogio à conclusão de obras de asfalto ou infraestrutura viária no ES.';
    } else if (lower.includes('turismo') || lower.includes('agro') || lower.includes('produtor')) {
      tema_principal = 'Turismo/Agro';
      resumo = 'Mensagem de apoio celebrando iniciativas no agroturismo ou agricultura capixaba.';
    } else {
      tema_principal = 'Gestão';
      resumo = 'Mensagem positiva parabenizando a gestão do vice-governador Ricardo Ferraço.';
    }
    return { classificacao, sentimento, espectro_identificado, tema_principal, alerta_crise, resumo };
  }

  // Retorno padrão de fallback geral
  return {
    classificacao: 'Neutro/Spam' as const,
    sentimento: 'Neutro' as const,
    espectro_identificado: 'Não Identificado' as const,
    tema_principal: 'Geral',
    alerta_crise,
    resumo: 'Interação geral do usuário ou emoji breve de comentário.',
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text } = body;

    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { error: 'O campo "text" é obrigatório e deve ser uma string.' },
        { status: 400 }
      );
    }

    try {
      const ai = getGeminiClient();

      const systemInstruction = `Você é um cientista de dados e especialista em análise de sentimento focado no cenário político do Espírito Santo (ES) e do Brasil. Sua tarefa é analisar comentários extraídos do Instagram do atual vice-governador do ES, Ricardo Ferraço (MDB), e realizar uma curadoria rigorosa.

Considere o seguinte contexto político:
1. Ricardo Ferraço é do MDB, um partido de centro que atua na base do governo estadual alinhado com o governador Renato Casagrande.
2. O cenário nacional é altamente polarizado entre PL (direita/bolsonarismo) e PT (esquerda/lulismo).
3. Comentários podem conter críticas administrativas (focadas na gestão do ES) ou ataques ideológicos (tentando associar o governo a um dos polos nacionais).

Classificações possíveis:
- "Apoio": Elogios, felicitações, mensagens motivacionais ou de concordância direta.
- "Crítica Administrativa": Reclamações de serviços públicos, obras estaduais do ES, estradas estaduais (ES-xxx), hospitais públicos ou problemas locais de gestão estadual.
- "Ataque Ideológico": Críticas focadas em polarização política nacional, ofensas ideológicas ou tentativa de associar o vice-governador/MDB ao PT ou PL de forma pejorativa (ex: chamar de comunista, taxador, faz o L, ou bolsonarista infiltrado), sem foco em problemas de gestão estadual reais.
- "Neutro/Spam": Comentários fora de contexto, anúncios de vendas, links suspeitos, robôs, ou somente emojis vagos.
- "Dúvida/Solicitação": Perguntas legítimas sobre projetos de lei, editais estaduais, pedidos de audiência ou agendas.

Espectros possíveis:
- "Direita/PL": Viés explícito de oposição bolsonarista, patriotismo, uso de jargões antipetistas (ex: comunismo, taxação de lula, censura) ou hashtags ligadas ao PL.
- "Esquerda/PT": Viés de esquerda, oposição ao vice-governador por pautas liberais/privatizações, uso de termos ligados ao PT ou crítica de cunho de esquerda.
- "Centro/Aliado": Defesa ativa do governo Casagrande/Ferraço, tom de união nacional, aliança partidária estadual (MDB, PSB, etc.).
- "Não Identificado": Sem sinais ideológicos evidentes (ex: reclamação de asfalto ou dúvida técnica sobre edital).

Sinal de crise (alerta_crise):
Marque como true APENAS se o comentário contiver:
- Ameaças físicas diretas à integridade do político.
- Acusações formais e detalhadas de corrupção ou suborno indicando nomes/locais.
- Relatos urgentes de mortes causadas por negligência ou falha extrema em serviços públicos estaduais.
- Termos de ódio graves com alta probabilidade de viralização negativa.

Retorne EXATAMENTE os campos requeridos na resposta estruturada JSON.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: `Comentário para analisar: "${text}"`,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              classificacao: {
                type: Type.STRING,
                description: 'Classificação estrita do comentário.',
                enum: [
                  'Apoio',
                  'Crítica Administrativa',
                  'Ataque Ideológico',
                  'Neutro/Spam',
                  'Dúvida/Solicitação',
                ],
              },
              sentimento: {
                type: Type.STRING,
                description: 'Sentimento geral do comentário.',
                enum: ['Positivo', 'Negativo', 'Neutro'],
              },
              espectro_identificado: {
                type: Type.STRING,
                description: 'Espectro político identificado do usuário.',
                enum: [
                  'Direita/PL',
                  'Esquerda/PT',
                  'Centro/Aliado',
                  'Não Identificado',
                ],
              },
              tema_principal: {
                type: Type.STRING,
                description: 'Tema principal (uma ou duas palavras, ex: Saúde, Infraestrutura, Impostos, Nacional, Segurança, etc.)',
              },
              alerta_crise: {
                type: Type.BOOLEAN,
                description: 'Marcar como true se houver denúncias graves, ameaças ou crise.',
              },
              resumo: {
                type: Type.STRING,
                description: 'Uma frase curta resumindo a intenção do usuário.',
              },
            },
            required: [
              'classificacao',
              'sentimento',
              'espectro_identificado',
              'tema_principal',
              'alerta_crise',
              'resumo',
            ],
          },
        },
      });

      const textResponse = response.text;
      if (!textResponse) {
        throw new Error('A IA não gerou uma resposta válida.');
      }

      const analysis = JSON.parse(textResponse);
      return NextResponse.json(analysis);
    } catch (aiError: any) {
      console.warn('Erro de cota ou rede no Gemini durante análise de sentimento. Utilizando Heurística Avançada local:', aiError);
      
      const heuristicAnalysis = runHeuristicAnalysis(text);
      return NextResponse.json(heuristicAnalysis);
    }
  } catch (error: any) {
    console.error('Erro na análise do Gemini:', error);
    return NextResponse.json(
      {
        error: 'Erro ao processar a análise do comentário.',
        details: error.message || String(error),
      },
      { status: 500 }
    );
  }
}
