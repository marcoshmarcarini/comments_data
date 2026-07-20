'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  MessageSquare,
  AlertTriangle,
  Heart,
  TrendingUp,
  ShieldAlert,
  Search,
  Filter,
  RefreshCw,
  Plus,
  Sparkles,
  Download,
  Terminal,
  Instagram,
  Settings,
  X,
  FileText,
  Clock,
  CheckCircle2,
  HelpCircle,
  Hash,
  Activity,
  ArrowRight,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  InstagramComment,
  AIAnalysis,
  ClassificacaoType,
  SentimentoType,
  EspectroType
} from '../lib/types';

// Posts reais do Instagram do Ricardo Ferraço no Espírito Santo
export interface InstagramPost {
  id: string;
  theme: string;
  imageUrl: string;
  caption: string;
  likesCount: number;
  commentsCount: number;
  date: string;
}

const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'post_1',
    theme: 'Infraestrutura',
    imageUrl: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&q=80&w=400',
    caption: 'Acompanhando de perto as obras de duplicação e melhorias na ES-010! Infraestrutura de qualidade para impulsionar o turismo e garantir mais segurança para os capixabas. Parceria forte com o governador Renato Casagrande! 🛣️🚧 #EspiritoSanto #ObrasES',
    likesCount: 342,
    commentsCount: 15,
    date: '20-07-2026',
  },
  {
    id: 'post_2',
    theme: 'Economia',
    imageUrl: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&q=80&w=400',
    caption: 'Reunião estratégica para atração de novos negócios e expansão industrial no Espírito Santo. Nosso foco é gerar emprego e renda para o trabalhador capixaba, mantendo o ES como referência em equilíbrio fiscal e competitividade! 💼📈 #EconomiaES #Desenvolvimento',
    likesCount: 512,
    commentsCount: 18,
    date: '19-07-2026',
  },
  {
    id: 'post_3',
    theme: 'Agronegócio',
    imageUrl: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=400',
    caption: 'Sábado produtivo conversando com nossos produtores na Feira de Agroturismo em Venda Nova do Imigrante. O agronegócio capixaba, especialmente nosso café de qualidade, é motivo de orgulho e motor da nossa economia! ☕🌾 #AgroES #TurismoES',
    likesCount: 289,
    commentsCount: 12,
    date: '18-07-2026',
  },
  {
    id: 'post_4',
    theme: 'Segurança Pública',
    imageUrl: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=400',
    caption: 'Mais tecnologia e policiamento para combater o crime! Hoje entregamos novas viaturas e equipamentos integrados para as polícias Civil e Militar de Cariacica, Serra e Vila Velha. Segurança é prioridade! 🚓👮 #SegurancaES #PaznoES',
    likesCount: 421,
    commentsCount: 16,
    date: '17-07-2026',
  }
];

// Preset inicial de dados reais do ecossistema político do ES para Ricardo Ferraço
const INITIAL_COMMENTS: (InstagramComment & { postId: string })[] = [
  {
    id: 'comment_1',
    postId: 'post_1',
    username: 'capixaba_forte',
    text: 'Parabéns vice-governador pelo excelente trabalho na duplicação da ES-010! Nosso estado precisa disso para o desenvolvimento e segurança nas estradas.',
    timestamp: '2026-07-20T08:30:00Z',
    likeCount: 42,
    status: 'Analisado',
    analysis: {
      classificacao: 'Apoio',
      sentimento: 'Positivo',
      espectro_identificado: 'Centro/Aliado',
      tema_principal: 'Infraestrutura',
      alerta_crise: false,
      resumo: 'Elogia o vice-governador pelas obras de duplicação na rodovia estadual ES-010.'
    }
  },
  {
    id: 'comment_2',
    postId: 'post_2',
    username: 'maria_vv',
    text: 'Enquanto vocês ficam tirando foto em inauguração de praça, a saúde no Hospital Infantil de Vila Velha está um caos! Meu filho esperou 8 horas ontem e não tinha pediatra suficiente.',
    timestamp: '2026-07-20T09:15:00Z',
    likeCount: 15,
    status: 'Pendente',
  },
  {
    id: 'comment_3',
    postId: 'post_2',
    username: 'patriota_es_22',
    text: 'MDB é tudo em cima do muro... Se associaram ao PT comunista a nível nacional e agora querem posar de moderados aqui no Espírito Santo. Não enganam ninguém, no ES a direita de verdade vai vencer em 2026!',
    timestamp: '2026-07-20T10:02:00Z',
    likeCount: 88,
    status: 'Analisado',
    analysis: {
      classificacao: 'Ataque Ideológico',
      sentimento: 'Negativo',
      espectro_identificado: 'Direita/PL',
      tema_principal: 'Nacional',
      alerta_crise: false,
      resumo: 'Ataca ideologicamente o partido MDB por suposta associação com o PT nacional, prevendo vitória da direita.'
    }
  },
  {
    id: 'comment_4',
    postId: 'post_3',
    username: 'lucas_linhares',
    text: 'O senhor vai estar presente na feira de agroturismo em Venda Nova do Imigrante no próximo final de semana? Gostaríamos de apresentar uma proposta da nossa cooperativa.',
    timestamp: '2026-07-20T11:45:00Z',
    likeCount: 3,
    status: 'Pendente',
  },
  {
    id: 'comment_5',
    postId: 'post_2',
    username: 'roberto_antunes',
    text: 'Denúncia grave: Tem funcionário fantasma na subsecretaria regional de saúde desviando verba de emendas parlamentares destinadas a exames de alta complexidade! Tenho a lista completa de nomes e comprovantes de transferência bancária. Se ninguém fizer nada, vou mandar pro Ministério Público e marcar a imprensa amanhã cedo!',
    timestamp: '2026-07-20T12:10:00Z',
    likeCount: 124,
    status: 'Analisado',
    analysis: {
      classificacao: 'Crítica Administrativa',
      sentimento: 'Negativo',
      espectro_identificado: 'Não Identificado',
      tema_principal: 'Corrupção',
      alerta_crise: true,
      resumo: 'Realiza denúncia grave de desvio de verbas e ameaça denunciar ao Ministério Público e imprensa.'
    }
  },
  {
    id: 'comment_6',
    postId: 'post_2',
    username: 'vitoria_conectada',
    text: 'Excelente gestão! Ricardo Ferraço sempre muito equilibrado na condução da economia e focado na atração de novas indústrias e empregos para o nosso Espírito Santo.',
    timestamp: '2026-07-20T13:22:00Z',
    likeCount: 19,
    status: 'Analisado',
    analysis: {
      classificacao: 'Apoio',
      sentimento: 'Positivo',
      espectro_identificado: 'Centro/Aliado',
      tema_principal: 'Economia',
      alerta_crise: false,
      resumo: 'Elogia o vice-governador por sua atuação equilibrada e foco no desenvolvimento econômico e empregos.'
    }
  },
  {
    id: 'comment_7',
    postId: 'post_2',
    username: 'marcos_es_pt',
    text: 'Engraçado que o vice-governador se diz moderado de centro, mas privatizou o saneamento básico e vive de mãos dadas com os empresários do agronegócio que destroem o meio ambiente do ES. O povo quer pautas sociais de verdade, chega de governinho liberal!',
    timestamp: '2026-07-20T14:05:00Z',
    likeCount: 31,
    status: 'Pendente',
  },
  {
    id: 'comment_8',
    postId: 'post_4',
    username: 'bot_seguidores_barato',
    text: 'Acesse nosso perfil e compre seguidores reais de forma instantânea! Promoção exclusiva para figuras públicas e políticos de destaque. 🚀🚀 Chame no Direct!',
    timestamp: '2026-07-20T14:30:00Z',
    likeCount: 0,
    status: 'Analisado',
    analysis: {
      classificacao: 'Neutro/Spam',
      sentimento: 'Neutro',
      espectro_identificado: 'Não Identificado',
      tema_principal: 'Spam',
      alerta_crise: false,
      resumo: 'Comentário automatizado oferecendo venda de seguidores no Instagram (Spam).'
    }
  },
  {
    id: 'comment_9',
    postId: 'post_1',
    username: 'jacaraipe_news',
    text: 'A duplicação ficou show de bola! Jacaraípe estava precisando desse asfalto de qualidade há anos. Parabéns DER e Ricardo!',
    timestamp: '2026-07-20T14:40:00Z',
    likeCount: 33,
    status: 'Analisado',
    analysis: {
      classificacao: 'Apoio',
      sentimento: 'Positivo',
      espectro_identificado: 'Centro/Aliado',
      tema_principal: 'Infraestrutura',
      alerta_crise: false,
      resumo: 'Elogia as obras de duplicação finalizadas no trecho de Jacaraípe.'
    }
  },
  {
    id: 'comment_10',
    postId: 'post_1',
    username: 'capixaba_revoltado_es',
    text: 'Legal o asfalto na ES-010, mas e os buracos imensos na rodovia ES-080 ligando Colatina a São Domingos do Norte? Carros quebrando pneu todo dia lá. Esqueceu o interior?',
    timestamp: '2026-07-20T15:10:00Z',
    likeCount: 22,
    status: 'Pendente',
  },
  {
    id: 'comment_11',
    postId: 'post_3',
    username: 'produtor_santamaria',
    text: 'A agricultura familiar aqui em Santa Maria de Jetibá agradece o apoio constante. A desburocratização das licenças ambientais ajudou demais as cooperativas!',
    timestamp: '2026-07-20T15:20:00Z',
    likeCount: 51,
    status: 'Analisado',
    analysis: {
      classificacao: 'Apoio',
      sentimento: 'Positivo',
      espectro_identificado: 'Centro/Aliado',
      tema_principal: 'Agronegócio',
      alerta_crise: false,
      resumo: 'Agradece o vice-governador pelo suporte na liberação e simplificação de licenças rurais.'
    }
  },
  {
    id: 'comment_12',
    postId: 'post_3',
    username: 'cafe_caparao_der',
    text: 'Ricardo, os cafeicultores do Caparaó estão preocupados com a falta de pavimentação do programa Caminhos do Campo nas estradas de terra secundárias. Vai ter recursos novos no orçamento de 2026?',
    timestamp: '2026-07-20T15:45:00Z',
    likeCount: 14,
    status: 'Pendente',
  },
  {
    id: 'comment_13',
    postId: 'post_4',
    username: 'cariacica_vigilante',
    text: 'Excelente entrega das novas viaturas em Cariacica! A polícia militar precisava de veículos mais modernos para subir os morros com mais segurança.',
    timestamp: '2026-07-20T16:15:00Z',
    likeCount: 29,
    status: 'Analisado',
    analysis: {
      classificacao: 'Apoio',
      sentimento: 'Positivo',
      espectro_identificado: 'Centro/Aliado',
      tema_principal: 'Segurança Pública',
      alerta_crise: false,
      resumo: 'Comemora a entrega de viaturas policiais modernas no município de Cariacica.'
    }
  },
  {
    id: 'comment_14',
    postId: 'post_4',
    username: 'vix_assustada',
    text: 'E o policiamento no centro comercial de Vila Velha, Glória? Assalto a pedestres e lojistas todo santo dia à luz do dia! Viaturas novas são ótimas, mas precisam circular dentro dos bairros também.',
    timestamp: '2026-07-20T16:30:00Z',
    likeCount: 61,
    status: 'Pendente',
  },
  {
    id: 'comment_15',
    postId: 'post_4',
    username: 'patriota_vilavelha',
    text: 'Sombra de esquerdistas infiltrados no governo estadual só pensam em direitos humanos para criminosos! Tem que deixar a polícia trabalhar e prender de verdade. Chega de conversa fiada do MDB moderado.',
    timestamp: '2026-07-20T16:50:00Z',
    likeCount: 74,
    status: 'Analisado',
    analysis: {
      classificacao: 'Ataque Ideológico',
      sentimento: 'Negativo',
      espectro_identificado: 'Direita/PL',
      tema_principal: 'Segurança Pública',
      alerta_crise: false,
      resumo: 'Reclama ideologicamente da atuação moderada do MDB em segurança e pede leis severas.'
    }
  }
];

const PRESET_SIMULATION_TEMPLATES = [
  {
    title: 'Apoio (Administrativo)',
    text: 'Apoio total ao Ricardo Ferraço! Muito bom ver o governo do ES investindo no interior e valorizando a agricultura familiar em Santa Maria de Jetibá. Trabalho de excelência!'
  },
  {
    title: 'Crítica em Educação',
    text: 'Vice-governador, precisamos de ajuda urgente na escola estadual de Cariacica! O teto da quadra de esportes está caindo e os alunos estão sem aula de educação física há 3 meses.'
  },
  {
    title: 'Ataque de Direita (PL)',
    text: 'MDB e PT são farinha do mesmo saco! Ricardo Ferraço finge que é de centro mas apoia essa reforma tributária absurda que vai afundar o microempreendedor capixaba. Em 2026 a direita vai limpar o ES.'
  },
  {
    title: 'Ataque de Esquerda (PT)',
    text: 'Ferraço representa as oligarquias capixabas, só governa para os barões do café e da celulose. Nada para a periferia de Cariacica e Serra. Precisamos de um governo popular de verdade!'
  },
  {
    title: 'Alerta de Crise Grave',
    text: 'URGENTE: Desvio de verba milionário nas obras da ponte da ES-482 em Cachoeiro de Itapemirim! O engenheiro chefe da construtora é primo do secretário estadual e o asfalto já está quebrando. Vou enviar as fotos e as notas superfaturadas pro MP hoje!'
  }
];

function getUniqueId(): string {
  return `custom_${Date.now()}`;
}

function getCurrentIsoString(): string {
  return new Date().toISOString();
}

export default function Dashboard() {
  const [comments, setComments] = useState<InstagramComment[]>([]);
  const [selectedPostId, setSelectedPostId] = useState<string>('all');
  const [syncLimit, setSyncLimit] = useState<number>(20);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterClassificacao, setFilterClassificacao] = useState<string>('all');
  const [filterSentimento, setFilterSentimento] = useState<string>('all');
  const [filterEspectro, setFilterEspectro] = useState<string>('all');
  const [filterCrise, setFilterCrise] = useState<string>('all');

  const [activeTab, setActiveTab] = useState<'comentarios' | 'integracao'>('comentarios');
  const [customUsername, setCustomUsername] = useState('');
  const [customCommentText, setCustomCommentText] = useState('');
  const [instantAnalyze, setInstantAnalyze] = useState(true);

  // Estados de loading
  const [analyzingIds, setAnalyzingIds] = useState<Record<string, boolean>>({});
  const [isBulkAnalyzing, setIsBulkAnalyzing] = useState(false);
  const [isAddingLoading, setIsAddingLoading] = useState(false);

  // Detalhe de JSON selecionado
  const [viewingJSONComment, setViewingJSONComment] = useState<InstagramComment | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Relógio em tempo real
  const [timeStr, setTimeStr] = useState('');

  // Sincronizar com Instagram Real de Ricardo Ferraço
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncUrl, setSyncUrl] = useState('https://www.instagram.com/ricardoferraco/');
  const [syncAccessToken, setSyncAccessToken] = useState('');
  const [syncBusinessId, setSyncBusinessId] = useState('');
  const [syncSuccess, setSyncSuccess] = useState<string | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [showAdvancedSync, setShowAdvancedSync] = useState(false);

  const handleSyncInstagram = async () => {
    setIsSyncing(true);
    setSyncSuccess(null);
    setSyncError(null);
    const activePost = INSTAGRAM_POSTS.find(p => p.id === selectedPostId);
    try {
      const res = await fetch('/api/instagram/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profileUrl: syncUrl,
          accessToken: syncAccessToken.trim() || undefined,
          instagramBusinessAccountId: syncBusinessId.trim() || undefined,
          limit: syncLimit,
          postId: selectedPostId,
          postTheme: activePost?.theme,
          postCaption: activePost?.caption,
        }),
      });

      if (!res.ok) {
        throw new Error('Falha na resposta do servidor de sincronização.');
      }

      const data = await res.json();
      if (data.comments && data.comments.length > 0) {
        const existingTexts = new Set(comments.map((c) => c.text.toLowerCase().trim()));
        const uniqueNewComments = data.comments.filter(
          (newC: InstagramComment) => !existingTexts.has(newC.text.toLowerCase().trim())
        );

        if (uniqueNewComments.length > 0) {
          const updated = [...uniqueNewComments, ...comments];
          saveComments(updated);
          setSyncSuccess(
            `Sincronizado! Importados ${uniqueNewComments.length} novos comentários para o post selecionado de @ricardoferraco.`
          );

          if (instantAnalyze) {
            setIsBulkAnalyzing(true);
            // We run them sequentially
            for (const comment of uniqueNewComments) {
              await handleAnalyzeComment(comment.id, comment.text);
            }
            setIsBulkAnalyzing(false);
          }
        } else {
          setSyncSuccess('O feed deste post já está atualizado. Nenhum comentário novo.');
        }
      } else {
        setSyncSuccess('Nenhum comentário recente encontrado para este post.');
      }
    } catch (err: any) {
      console.error('Erro na sincronização:', err);
      setSyncError('Não foi possível sincronizar o feed do Instagram.');
    } finally {
      setIsSyncing(false);
    }
  };

  // Inicializa dados com persistência local e mapeia comentários antigos sem postId para post_1 ou correspondente
  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('rf_instagram_comments') : null;
    const timer = setTimeout(() => {
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          const sanitized = parsed.map((c: any) => {
            if (!c.postId) {
              // Associa de forma inteligente com base no texto
              if (c.text.includes('010') || c.text.includes('asfalto') || c.text.includes('rodovia') || c.text.includes('obras')) {
                return { ...c, postId: 'post_1' };
              } else if (c.text.includes('agro') || c.text.includes('café') || c.text.includes('Venda Nova') || c.text.includes('cooperativa')) {
                return { ...c, postId: 'post_3' };
              } else if (c.text.includes('segurança') || c.text.includes('assalto') || c.text.includes('viatura') || c.text.includes('polícia')) {
                return { ...c, postId: 'post_4' };
              } else {
                return { ...c, postId: 'post_2' };
              }
            }
            return c;
          });
          setComments(sanitized);
        } catch (e) {
          console.error('Erro ao parsear dados locais:', e);
          setComments(INITIAL_COMMENTS);
        }
      } else {
        setComments(INITIAL_COMMENTS);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Salva dados locais
  const saveComments = (newComments: InstagramComment[]) => {
    setComments(newComments);
    if (typeof window !== 'undefined') {
      localStorage.setItem('rf_instagram_comments', JSON.stringify(newComments));
    }
  };

  // Atualiza relógio
  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      setTimeStr(d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Função para fazer análise de um comentário via API real do Gemini (com atualização funcional segura)
  const handleAnalyzeComment = async (id: string, commentText: string) => {
    setAnalyzingIds((prev) => ({ ...prev, [id]: true }));
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: commentText }),
      });

      if (!res.ok) {
        throw new Error('Falha na resposta da API de análise.');
      }

      const analysis: AIAnalysis = await res.json();

      setComments((prevComments) => {
        const updated = prevComments.map((c) => {
          if (c.id === id) {
            return {
              ...c,
              status: 'Analisado' as const,
              analysis,
            };
          }
          return c;
        });
        if (typeof window !== 'undefined') {
          localStorage.setItem('rf_instagram_comments', JSON.stringify(updated));
        }
        return updated;
      });
    } catch (err) {
      console.error('Erro ao analisar comentário:', err);
      setComments((prevComments) => {
        const updated = prevComments.map((c) => {
          if (c.id === id) {
            return {
              ...c,
              status: 'Erro' as const,
            };
          }
          return c;
        });
        if (typeof window !== 'undefined') {
          localStorage.setItem('rf_instagram_comments', JSON.stringify(updated));
        }
        return updated;
      });
    } finally {
      setAnalyzingIds((prev) => ({ ...prev, [id]: false }));
    }
  };

  // Analisa todos os comentários pendentes em lote (filtrados pelo post selecionado)
  const handleBulkAnalyze = async () => {
    const relevantPendentes = selectedPostId === 'all'
      ? comments.filter((c) => c.status === 'Pendente')
      : comments.filter((c) => c.status === 'Pendente' && c.postId === selectedPostId);

    if (relevantPendentes.length === 0) return;

    setIsBulkAnalyzing(true);
    for (const comment of relevantPendentes) {
      await handleAnalyzeComment(comment.id, comment.text);
    }
    setIsBulkAnalyzing(false);
  };

  // Deleta um comentário
  const handleDeleteComment = (id: string) => {
    const updated = comments.filter((c) => c.id !== id);
    saveComments(updated);
  };

  // Reseta para dados padrão
  const handleResetDefault = () => {
    if (window.confirm('Deseja resetar a lista de comentários para o estado padrão? Suas análises customizadas serão reiniciadas.')) {
      saveComments(INITIAL_COMMENTS);
    }
  };

  // Limpa todos os comentários
  const handleClearAll = () => {
    if (window.confirm('Deseja excluir TODOS os comentários da lista?')) {
      saveComments([]);
    }
  };

  // Adiciona comentário customizado simulado do Instagram associado ao post selecionado
  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    const commentText = customCommentText.trim();
    if (!commentText) return;

    // Use pure and deterministic calculations to comply with react-hooks/purity
    const mockIdSuffix = comments.length + 1;
    const username = customUsername.trim() || `capixaba_${mockIdSuffix}`;
    const newId = getUniqueId();
    const calculatedLikes = (commentText.length * 3) % 15;

    const newComment: InstagramComment = {
      id: newId,
      postId: selectedPostId === 'all' ? 'post_1' : selectedPostId,
      username,
      text: commentText,
      timestamp: getCurrentIsoString(),
      likeCount: calculatedLikes,
      status: 'Pendente' as const,
    };

    const updatedComments = [newComment, ...comments];
    saveComments(updatedComments);

    setCustomCommentText('');
    setCustomUsername('');

    if (instantAnalyze) {
      await handleAnalyzeComment(newId, newComment.text);
    }
  };

  // Preenche template de simulação rápido com mapeamento puro e determinístico
  const handleApplyTemplate = (text: string) => {
    setCustomCommentText(text);
    if (!customUsername) {
      const userList = ['gabriel_es', 'politica_capixaba', 'carla_linhares', 'patriota_vilavelha', 'serra_online'];
      const deterministicIndex = text.length % userList.length;
      setCustomUsername(userList[deterministicIndex]);
    }
  };

  // Filtra comentários com base nos filtros ativos e no post selecionado
  const filteredComments = useMemo(() => {
    const relevantComments = selectedPostId === 'all'
      ? comments
      : comments.filter(c => c.postId === selectedPostId);

    return relevantComments.filter((c) => {
      const matchesSearch =
        c.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (c.analysis?.tema_principal || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (c.analysis?.resumo || '').toLowerCase().includes(searchQuery.toLowerCase());

      const matchesClassificacao =
        filterClassificacao === 'all' || c.analysis?.classificacao === filterClassificacao;

      const matchesSentimento =
        filterSentimento === 'all' || c.analysis?.sentimento === filterSentimento;

      const matchesEspectro =
        filterEspectro === 'all' || c.analysis?.espectro_identificado === filterEspectro;

      const matchesCrise =
        filterCrise === 'all' ||
        (filterCrise === 'true' && c.analysis?.alerta_crise === true) ||
        (filterCrise === 'false' && (c.analysis?.alerta_crise === false || !c.analysis));

      return matchesSearch && matchesClassificacao && matchesSentimento && matchesEspectro && matchesCrise;
    });
  }, [comments, selectedPostId, searchQuery, filterClassificacao, filterSentimento, filterEspectro, filterCrise]);

  // Estatísticas calculadas escopadas ao post selecionado
  const stats = useMemo(() => {
    const relevantComments = selectedPostId === 'all'
      ? comments
      : comments.filter(c => c.postId === selectedPostId);

    const total = relevantComments.length;
    const pendentes = relevantComments.filter((c) => c.status === 'Pendente').length;
    const analisados = relevantComments.filter((c) => c.status === 'Analisado').length;
    const erros = relevantComments.filter((c) => c.status === 'Erro').length;

    let alertasCrise = 0;
    let positivos = 0;
    let negativos = 0;
    let neutros = 0;

    const classificacoes: Record<ClassificacaoType, number> = {
      'Apoio': 0,
      'Crítica Administrativa': 0,
      'Ataque Ideológico': 0,
      'Neutro/Spam': 0,
      'Dúvida/Solicitação': 0,
    };

    const espectros: Record<EspectroType, number> = {
      'Direita/PL': 0,
      'Esquerda/PT': 0,
      'Centro/Aliado': 0,
      'Não Identificado': 0,
    };

    relevantComments.forEach((c) => {
      if (c.status === 'Analisado' && c.analysis) {
        const { sentimento, classificacao, espectro_identificado, alerta_crise } = c.analysis;

        if (alerta_crise) alertasCrise++;

        if (sentimento === 'Positivo') positivos++;
        else if (sentimento === 'Negativo') negativos++;
        else neutros++;

        if (classificacao in classificacoes) {
          classificacoes[classificacao]++;
        }

        if (espectro_identificado in espectros) {
          espectros[espectro_identificado]++;
        }
      }
    });

    return {
      total,
      pendentes,
      analisados,
      erros,
      alertasCrise,
      positivos,
      negativos,
      neutros,
      classificacoes,
      espectros,
    };
  }, [comments, selectedPostId]);

  // Helper para exportar dados para CSV
  const handleExportCSV = () => {
    const headers = 'ID,Username,Texto,Status,Classificacao,Sentimento,Espectro,Tema,Crise,Resumo\n';
    const rows = filteredComments
      .map((c) => {
        const textClean = c.text.replace(/"/g, '""').replace(/\n/g, ' ');
        const analysis = c.analysis;
        return `"${c.id}","${c.username}","${textClean}","${c.status}","${analysis?.classificacao || ''}","${analysis?.sentimento || ''}","${analysis?.espectro_identificado || ''}","${analysis?.tema_principal || ''}","${analysis?.alerta_crise ? 'Sim' : 'Não'}","${analysis?.resumo || ''}"`;
      })
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `curadoria_comentarios_ricardo_ferraco_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Helper para exportar dados para JSON
  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(filteredComments, null, 2));
    const link = document.createElement('a');
    link.href = dataStr;
    link.setAttribute('download', `curadoria_comentarios_ricardo_ferraco_${Date.now()}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col min-h-screen font-sans bg-[#09090B] text-[#FAFAFA]">
      {/* HEADER SUPERIOR */}
      <header className="border-b border-[#27272A] bg-[#09090B]/95 sticky top-0 z-40 backdrop-blur-md px-4 py-3 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-green-500 via-[#2563EB] to-yellow-400 p-0.5 shadow-lg shadow-[#2563EB]/10 flex items-center justify-center">
              <div className="h-full w-full bg-[#09090B] rounded-[10px] flex items-center justify-center">
                <Instagram className="h-5 w-5 text-blue-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-[#FAFAFA]">
                  Curador de Comentários
                </h1>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-[#2563EB]/10 text-blue-400 border border-[#27272A]">
                  Gabinete Digital
                </span>
              </div>
              <p className="text-xs text-[#A1A1AA] flex items-center gap-1.5">
                <span className="inline-block h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                Ricardo Ferraço (Vice-Governador ES) • Monitoramento IA Ativo
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end md:self-auto">
            {/* Relógio Brasília */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#09090B] border border-[#27272A] text-xs font-mono text-[#FAFAFA]">
              <Clock className="h-3.5 w-3.5 text-blue-400" />
              <span>Vitoria/ES: {timeStr || '--:--:--'}</span>
            </div>

            {/* Abas */}
            <nav className="flex bg-[#09090B] p-1 rounded-lg border border-[#27272A] text-xs">
              <button
                onClick={() => setActiveTab('comentarios')}
                className={`px-3 py-1.5 rounded-md font-medium transition ${
                  activeTab === 'comentarios'
                    ? 'bg-[#2563EB] text-[#FAFAFA] shadow-md'
                    : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('integracao')}
                className={`px-3 py-1.5 rounded-md font-medium transition ${
                  activeTab === 'integracao'
                    ? 'bg-[#2563EB] text-[#FAFAFA] shadow-md'
                    : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                }`}
              >
                Guia API Graph
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* DASHBOARD PRINCIPAL */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
        {activeTab === 'comentarios' ? (
          <>
            {/* SEÇÃO 1: WIDGETS DE KPI / BENTO GRID */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Card 1: Total */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-[#18181B] border border-[#27272A] p-5 rounded-2xl relative overflow-hidden group hover:border-[#3F3F46] transition"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-xs font-medium text-[#A1A1AA] uppercase tracking-wider font-mono">Total Monitorado</p>
                    <p className="text-3xl font-bold font-mono text-[#FAFAFA] mt-1">{stats.total}</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#09090B] text-blue-400 border border-[#27272A]">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                </div>
                <div className="flex gap-2 text-xs text-[#A1A1AA]">
                  <span className="text-green-400 font-medium font-mono">{stats.analisados}</span> analisados
                  <span className="text-[#71717A] font-mono">•</span>
                  <span className="text-amber-400 font-medium font-mono">{stats.pendentes}</span> pendentes
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-[#2563EB] opacity-60"></div>
              </motion.div>

              {/* Card 2: Alertas de Crise */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.05 }}
                onClick={() => setFilterCrise(filterCrise === 'true' ? 'all' : 'true')}
                className={`p-5 rounded-2xl relative overflow-hidden group hover:border-red-500/50 cursor-pointer transition border ${
                  stats.alertasCrise > 0
                    ? 'bg-[#7F1D1D]/20 border-[#991B1B]/50 hover:bg-[#7F1D1D]/35'
                    : 'bg-[#18181B] border-[#27272A]'
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-xs font-medium text-[#A1A1AA] uppercase tracking-wider flex items-center gap-1.5 font-mono">
                      Alertas de Crise
                      {stats.alertasCrise > 0 && (
                        <span className="inline-block h-2 w-2 rounded-full bg-red-500 animate-ping"></span>
                      )}
                    </p>
                    <p className={`text-3xl font-bold font-mono mt-1 ${stats.alertasCrise > 0 ? 'text-red-400' : 'text-[#FAFAFA]'}`}>
                      {stats.alertasCrise}
                    </p>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${
                    stats.alertasCrise > 0
                      ? 'bg-[#7F1D1D]/50 text-red-400 border-[#991B1B]/30'
                      : 'bg-[#09090B] text-[#71717A] border-[#27272A]'
                  }`}>
                    <ShieldAlert className="h-5 w-5" />
                  </div>
                </div>
                <p className="text-xs text-[#71717A]">
                  {stats.alertasCrise > 0
                    ? 'Requer atenção imediata do Gabinete!'
                    : 'Nenhuma ameaça ou crise detectada.'}
                </p>
                <div className={`absolute bottom-0 left-0 right-0 h-1 opacity-60 ${
                  stats.alertasCrise > 0 ? 'bg-red-500' : 'bg-[#71717A]'
                }`}></div>
              </motion.div>

              {/* Card 3: Sentimento Geral */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="bg-[#18181B] border border-[#27272A] p-5 rounded-2xl relative overflow-hidden group hover:border-[#3F3F46] transition"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="text-xs font-medium text-[#A1A1AA] uppercase tracking-wider font-mono">Apoio vs Críticas</p>
                    <p className="text-xl font-bold text-[#FAFAFA] mt-1 font-mono">
                      {stats.analisados > 0
                        ? `${Math.round(((stats.positivos + (stats.classificacoes['Apoio'] || 0)) / (stats.analisados || 1)) * 100)}% Positivo`
                        : 'Aguardando IA'}
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#09090B] text-green-400 border border-[#27272A]">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                </div>
                {/* Stacked bar sentiment */}
                <div className="w-full bg-[#27272A] h-2.5 rounded-full overflow-hidden flex my-2">
                  <div
                    title="Positivo"
                    style={{ width: `${stats.analisados > 0 ? (stats.positivos / stats.analisados) * 100 : 33}%` }}
                    className="bg-green-500 h-full transition-all"
                  ></div>
                  <div
                    title="Neutro"
                    style={{ width: `${stats.analisados > 0 ? (stats.neutros / stats.analisados) * 100 : 33}%` }}
                    className="bg-[#71717A] h-full transition-all"
                  ></div>
                  <div
                    title="Negativo"
                    style={{ width: `${stats.analisados > 0 ? (stats.negativos / stats.analisados) * 100 : 34}%` }}
                    className="bg-red-500 h-full transition-all"
                  ></div>
                </div>
                <div className="flex justify-between items-center text-[10px] text-[#A1A1AA] font-mono">
                  <span className="text-green-400 font-bold">Pos: {stats.positivos}</span>
                  <span className="text-slate-300">Neu: {stats.neutros}</span>
                  <span className="text-red-400 font-bold">Neg: {stats.negativos}</span>
                </div>
              </motion.div>

              {/* Card 4: Polarização Política */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.15 }}
                className="bg-[#18181B] border border-[#27272A] p-5 rounded-2xl relative overflow-hidden group hover:border-[#3F3F46] transition"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="text-xs font-medium text-[#A1A1AA] uppercase tracking-wider font-mono">Viés Político Identificado</p>
                    <p className="text-xs text-[#71717A] mt-1">Espectro ideológico nacional</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#09090B] text-blue-400 border border-[#27272A]">
                    <Activity className="h-5 w-5" />
                  </div>
                </div>
                <div className="space-y-1.5 mt-1">
                  <div className="flex justify-between text-[11px] items-center">
                    <span className="text-blue-400 font-medium">Direita (PL):</span>
                    <span className="font-mono font-bold text-slate-200">{stats.espectros['Direita/PL']}</span>
                  </div>
                  <div className="flex justify-between text-[11px] items-center">
                    <span className="text-red-400 font-medium">Esquerda (PT):</span>
                    <span className="font-mono font-bold text-slate-200">{stats.espectros['Esquerda/PT']}</span>
                  </div>
                  <div className="flex justify-between text-[11px] items-center">
                    <span className="text-violet-400 font-medium">Centro/Aliado:</span>
                    <span className="font-mono font-bold text-slate-200">{stats.espectros['Centro/Aliado']}</span>
                  </div>
                </div>
              </motion.div>
            </section>

            {/* SEÇÃO: GRID DE POSTS DO INSTAGRAM (ESCOLHER POST EM UM GRID) */}
            <section className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-[#FAFAFA] flex items-center gap-2">
                    <Instagram className="h-4.5 w-4.5 text-[#2563EB]" />
                    Feed de Publicações de Ricardo Ferraço (@ricardoferraco)
                  </h2>
                  <p className="text-xs text-[#A1A1AA]">
                    Selecione uma publicação específica abaixo para analisar suas métricas e comentários, ou clique em &quot;Todas as Publicações&quot; para ver os dados unificados.
                  </p>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <span className="text-[10px] text-[#71717A] font-mono uppercase tracking-wider">Filtro Ativo:</span>
                  <span className="px-2.5 py-1 text-xs font-mono font-bold uppercase rounded-lg bg-[#2563EB]/10 text-blue-400 border border-[#2563EB]/20 shadow-sm shadow-[#2563EB]/5">
                    {selectedPostId === 'all' ? 'Todas as Publicações' : INSTAGRAM_POSTS.find(p => p.id === selectedPostId)?.theme}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {/* Card Especial: Todas as Publicações */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedPostId('all')}
                  className={`relative rounded-xl border p-4 cursor-pointer transition-all duration-300 flex flex-col justify-between overflow-hidden min-h-[145px] select-none ${
                    selectedPostId === 'all'
                      ? 'bg-gradient-to-br from-[#1E1B4B]/90 via-[#09090B] to-[#09090B] border-[#2563EB] shadow-lg shadow-[#2563EB]/10'
                      : 'bg-[#18181B] border-[#27272A] hover:border-[#3F3F46]'
                  }`}
                >
                  <div className="absolute top-0 right-0 -translate-y-1/3 translate-x-1/3 w-32 h-32 rounded-full bg-blue-500/10 blur-2xl pointer-events-none"></div>

                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="px-2 py-0.5 text-[9px] font-mono font-bold uppercase rounded bg-blue-950/50 text-blue-300 border border-blue-500/10">
                        Visão Geral
                      </span>
                      <div className={`h-2 w-2 rounded-full ${selectedPostId === 'all' ? 'bg-blue-400 animate-pulse' : 'bg-transparent'}`}></div>
                    </div>
                    <h3 className="text-sm font-bold text-[#FAFAFA]">Todas as Publicações</h3>
                    <p className="text-[11px] text-[#A1A1AA] mt-1 line-clamp-3 leading-relaxed">Visão agregada e centralizada de todos os comentários e métricas monitoradas no ES.</p>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-[#71717A] font-mono pt-3 border-t border-[#27272A]/50">
                    <span>{INSTAGRAM_POSTS.length} posts</span>
                    <span>{comments.length} comentados</span>
                  </div>
                </motion.div>

                {/* Cards das Publicações Reais baseadas no Feed */}
                {INSTAGRAM_POSTS.map((post) => {
                  const isSelected = selectedPostId === post.id;
                  const postCommentsCount = comments.filter(c => c.postId === post.id).length;
                  const themeColors: Record<string, string> = {
                    'Infraestrutura': 'bg-blue-950/40 text-blue-300 border-blue-500/10',
                    'Economia': 'bg-emerald-950/40 text-emerald-300 border-emerald-500/10',
                    'Agronegócio': 'bg-amber-950/40 text-amber-300 border-amber-500/10',
                    'Segurança Pública': 'bg-red-950/40 text-red-300 border-red-500/10',
                  };

                  return (
                    <motion.div
                      key={post.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedPostId(post.id)}
                      className={`rounded-xl border cursor-pointer transition-all duration-300 overflow-hidden flex flex-col justify-between min-h-[145px] relative select-none ${
                        isSelected
                          ? 'bg-gradient-to-br from-[#121214] to-[#09090B] border-[#2563EB] shadow-lg shadow-[#2563EB]/10 ring-1 ring-[#2563EB]'
                          : 'bg-[#18181B] border-[#27272A] hover:border-[#3F3F46]'
                      }`}
                    >
                      {/* Thumbnail com Overlay */}
                      <div className="h-16 w-full relative overflow-hidden bg-zinc-900 border-b border-[#27272A]/50">
                        <img
                          src={post.imageUrl}
                          alt={post.theme}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover opacity-50 hover:scale-105 transition duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-[#18181B]/40 to-transparent"></div>

                        <div className="absolute top-2 left-2 flex justify-between items-center right-2">
                          <span className={`px-1.5 py-0.5 text-[8px] font-mono font-bold uppercase rounded border ${themeColors[post.theme]}`}>
                            {post.theme}
                          </span>
                          <span className="text-[8px] text-[#A1A1AA] font-mono bg-[#09090B]/85 px-1 rounded">
                            {post.date}
                          </span>
                        </div>
                      </div>

                      <div className="p-3 flex-1 flex flex-col justify-between">
                        <p className="text-xs text-[#E4E4E7] line-clamp-2 leading-relaxed">
                          {post.caption}
                        </p>

                        <div className="flex justify-between items-center text-[10px] text-[#71717A] font-mono pt-2 mt-2 border-t border-[#27272A]/30">
                          <span className="flex items-center gap-1">
                            <Heart className="h-3 w-3 text-red-500/80" />
                            {post.likesCount}
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageSquare className="h-3 w-3 text-blue-400/80" />
                            {postCommentsCount} comentados
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </section>

            {/* SEÇÃO DE CONTROLES E TABELA/FORM */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* COLUNA ESQUERDA (2/3): FILTROS E LISTA DE COMENTÁRIOS */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-[#18181B] border border-[#27272A] rounded-2xl p-4 sm:p-6 space-y-4">
                  {/* Título e Ações Gerais */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#27272A]">
                    <div>
                      <h2 className="text-lg font-bold text-[#FAFAFA] flex items-center gap-2">
                        Inbox de Curadoria
                        <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-[#09090B] border border-[#27272A] text-[#A1A1AA] font-mono">
                          {filteredComments.length} filtrados
                        </span>
                      </h2>
                      <p className="text-xs text-[#A1A1AA]">
                        Classifique os comentários para entender os focos de insatisfação local vs polarização ideológica.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {/* Analisar pendentes */}
                      {stats.pendentes > 0 && (
                        <button
                          onClick={handleBulkAnalyze}
                          disabled={isBulkAnalyzing}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#2563EB] text-white flex items-center gap-1.5 shadow-lg shadow-[#2563EB]/10 hover:bg-[#1D4ED8] active:scale-95 disabled:opacity-50 transition cursor-pointer"
                        >
                          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                          {isBulkAnalyzing ? 'Analisando...' : `Analisar ${stats.pendentes} Pendente(s)`}
                        </button>
                      )}

                      {/* Botão exportação */}
                      <div className="flex rounded-lg overflow-hidden border border-[#27272A] bg-[#09090B] text-xs">
                        <button
                          onClick={handleExportCSV}
                          className="px-2.5 py-1.5 font-medium text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#1C1C1F] border-r border-[#27272A] flex items-center gap-1 transition"
                          title="Exportar Filtrados em CSV"
                        >
                          <Download className="h-3 w-3" />
                          <span>CSV</span>
                        </button>
                        <button
                          onClick={handleExportJSON}
                          className="px-2.5 py-1.5 font-medium text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#1C1C1F] flex items-center gap-1 transition"
                          title="Exportar Filtrados em JSON"
                        >
                          <FileText className="h-3 w-3" />
                          <span>JSON</span>
                        </button>
                      </div>

                      {/* Resetar padrões */}
                      <button
                        onClick={handleResetDefault}
                        className="p-1.5 rounded-lg border border-[#27272A] bg-[#09090B] text-[#A1A1AA] hover:text-[#FAFAFA] transition hover:bg-[#1C1C1F]"
                        title="Restaurar Comentários Padrão"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* BARRA DE FILTROS E BUSCA */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
                    {/* Busca */}
                    <div className="md:col-span-2 relative">
                      <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#71717A]" />
                      <input
                        type="text"
                        placeholder="Buscar por usuário, texto ou tema..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border bg-[#09090B] border-[#27272A] text-[#FAFAFA] placeholder-[#71717A] focus:outline-none focus:border-[#2563EB]/80 transition"
                      />
                      {searchQuery && (
                        <button
                          onClick={() => setSearchQuery('')}
                          className="absolute right-3 top-2.5 text-[#71717A] hover:text-[#FAFAFA]"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Filtro Classificacao */}
                    <div className="relative">
                      <select
                        value={filterClassificacao}
                        onChange={(e) => setFilterClassificacao(e.target.value)}
                        className="w-full pl-2 pr-4 py-2 text-xs rounded-lg border bg-[#09090B] border-[#27272A] text-[#A1A1AA] focus:outline-none focus:border-[#2563EB]/80 transition appearance-none cursor-pointer"
                      >
                        <option value="all">Classificação (Todas)</option>
                        <option value="Apoio">Apoio</option>
                        <option value="Crítica Administrativa">Crítica Administrativa</option>
                        <option value="Ataque Ideológico">Ataque Ideológico</option>
                        <option value="Dúvida/Solicitação">Dúvida/Solicitação</option>
                        <option value="Neutro/Spam">Neutro/Spam</option>
                      </select>
                      <Filter className="absolute right-2.5 top-3 h-3 w-3 text-[#71717A] pointer-events-none" />
                    </div>

                    {/* Filtro Sentimento */}
                    <div className="relative">
                      <select
                        value={filterSentimento}
                        onChange={(e) => setFilterSentimento(e.target.value)}
                        className="w-full pl-2 pr-4 py-2 text-xs rounded-lg border bg-[#09090B] border-[#27272A] text-[#A1A1AA] focus:outline-none focus:border-[#2563EB]/80 transition appearance-none cursor-pointer"
                      >
                        <option value="all">Sentimento (Todos)</option>
                        <option value="Positivo">Positivo</option>
                        <option value="Neutro">Neutro</option>
                        <option value="Negativo">Negativo</option>
                      </select>
                      <Filter className="absolute right-2.5 top-3 h-3 w-3 text-[#71717A] pointer-events-none" />
                    </div>

                    {/* Filtro Espectro */}
                    <div className="relative">
                      <select
                        value={filterEspectro}
                        onChange={(e) => setFilterEspectro(e.target.value)}
                        className="w-full pl-2 pr-4 py-2 text-xs rounded-lg border bg-[#09090B] border-[#27272A] text-[#A1A1AA] focus:outline-none focus:border-[#2563EB]/80 transition appearance-none cursor-pointer"
                      >
                        <option value="all">Viés Político (Todos)</option>
                        <option value="Direita/PL">Direita/PL</option>
                        <option value="Esquerda/PT">Esquerda/PT</option>
                        <option value="Centro/Aliado">Centro/Aliado</option>
                        <option value="Não Identificado">Não Identificado</option>
                      </select>
                      <Filter className="absolute right-2.5 top-3 h-3 w-3 text-[#71717A] pointer-events-none" />
                    </div>
                  </div>

                  {/* RESET FILTROS RAPIDAMENTE */}
                  {(searchQuery || filterClassificacao !== 'all' || filterSentimento !== 'all' || filterEspectro !== 'all' || filterCrise !== 'all') && (
                    <div className="flex items-center justify-between px-3 py-2 bg-[#1E3A8A]/10 border border-[#2563EB]/20 rounded-lg text-xs">
                      <span className="text-blue-400">Filtros ativos aplicados.</span>
                      <button
                        onClick={() => {
                          setSearchQuery('');
                          setFilterClassificacao('all');
                          setFilterSentimento('all');
                          setFilterEspectro('all');
                          setFilterCrise('all');
                        }}
                        className="text-blue-400 hover:text-blue-300 font-semibold"
                      >
                        Limpar todos os filtros
                      </button>
                    </div>
                  )}

                  {/* LISTA DE COMENTÁRIOS */}
                  <div className="space-y-4">
                    {filteredComments.length === 0 ? (
                      <div className="text-center py-12 border border-dashed border-[#27272A] rounded-xl space-y-3 bg-[#09090B]/50">
                        <MessageSquare className="h-8 w-8 text-[#71717A] mx-auto" />
                        <h3 className="text-sm font-semibold text-[#FAFAFA]">Nenhum comentário encontrado</h3>
                        <p className="text-xs text-[#71717A] max-w-sm mx-auto">
                          Não encontramos resultados para os filtros selecionados ou busca digitada. Tente limpar os filtros ou adicionar um novo comentário.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <AnimatePresence mode="popLayout">
                          {filteredComments.map((comment) => {
                            const isAnalyzing = analyzingIds[comment.id];
                            const isCrise = comment.analysis?.alerta_crise;

                            return (
                              <motion.article
                                key={comment.id}
                                layoutId={comment.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className={`rounded-xl border bg-[#18181B]/60 p-4 relative transition hover:bg-[#1C1C1F] hover:border-[#3F3F46]/80 ${
                                  isCrise
                                    ? 'border-red-500/40 bg-[#7F1D1D]/5 hover:border-red-500'
                                    : comment.status === 'Pendente'
                                    ? 'border-[#27272A]/80 border-dashed'
                                    : 'border-[#27272A]'
                                }`}
                              >
                                {isCrise && (
                                  <div className="absolute top-0 right-10 -translate-y-1/2 bg-red-600 text-white px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-md shadow-red-500/20">
                                    <ShieldAlert className="h-3 w-3 animate-bounce" />
                                    <span>Alerta de Crise</span>
                                  </div>
                                )}

                                {/* Card Header */}
                                <div className="flex items-start justify-between gap-3 mb-2.5">
                                  <div className="flex items-center gap-2">
                                    <div className="h-7 w-7 rounded-full bg-[#09090B] border border-[#27272A] flex items-center justify-center font-bold text-[10px] text-[#A1A1AA]">
                                      {comment.username.slice(0, 2).toUpperCase()}
                                    </div>
                                    <div>
                                      <div className="flex items-center gap-1.5">
                                        <span className="text-xs font-bold text-[#FAFAFA]">
                                          @{comment.username}
                                        </span>
                                        <span className="text-[#71717A] font-mono text-[10px]">•</span>
                                        <span className="text-[10px] text-[#71717A] font-mono">
                                          {new Date(comment.timestamp).toLocaleDateString('pt-BR', {
                                            day: 'numeric',
                                            month: 'short',
                                            hour: '2-digit',
                                            minute: '2-digit',
                                          })}
                                        </span>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-2">
                                    {/* Like count simulated */}
                                    <span className="flex items-center gap-1 text-[10px] text-[#71717A] font-mono">
                                      <Heart className="h-3 w-3 text-red-500/80 fill-red-500/15" />
                                      {comment.likeCount}
                                    </span>

                                    {/* Status Indicator */}
                                    {comment.status === 'Analisado' && (
                                      <span className="px-2 py-0.5 text-[10px] rounded bg-emerald-950/30 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                                        <CheckCircle2 className="h-3 w-3" />
                                        Analisado
                                      </span>
                                    )}
                                    {comment.status === 'Pendente' && (
                                      <span className="px-2 py-0.5 text-[10px] rounded bg-yellow-950/30 text-yellow-400 border border-yellow-500/20 flex items-center gap-1">
                                        <Clock className="h-3 w-3" />
                                        Pendente
                                      </span>
                                    )}
                                    {comment.status === 'Erro' && (
                                      <span className="px-2 py-0.5 text-[10px] rounded bg-red-950/30 text-red-400 border border-red-500/20">
                                        Erro IA
                                      </span>
                                    )}

                                    {/* Delete comment */}
                                    <button
                                      onClick={() => handleDeleteComment(comment.id)}
                                      className="p-1 rounded text-[#71717A] hover:text-red-400 hover:bg-[#09090B] transition"
                                      title="Excluir Comentário"
                                    >
                                      <X className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                </div>

                                {/* Comment Content */}
                                 <div className="text-[#E4E4E7] text-xs sm:text-sm pl-9 pr-4 mb-3.5 leading-relaxed font-sans">
                                   {comment.text}
                                 </div>

                                 {/* AI Tags & Summary View */}
                                {comment.status === 'Analisado' && comment.analysis && (
                                  <div className="pl-9 space-y-3 pt-3 border-t border-[#27272A]/50 bg-[#09090B]/20 rounded-lg p-3">
                                    {/* Badges de análise */}
                                    <div className="flex flex-wrap items-center gap-2">
                                      {/* Badge Classificação */}
                                      <span
                                        className={`px-2 py-0.5 text-[10px] font-semibold rounded-full border ${
                                          comment.analysis.classificacao === 'Apoio'
                                            ? 'bg-emerald-950/30 text-emerald-400 border-emerald-500/20'
                                            : comment.analysis.classificacao === 'Crítica Administrativa'
                                            ? 'bg-yellow-950/30 text-yellow-400 border-yellow-500/20'
                                            : comment.analysis.classificacao === 'Ataque Ideológico'
                                            ? 'bg-red-950/30 text-red-400 border-red-500/20'
                                            : comment.analysis.classificacao === 'Dúvida/Solicitação'
                                            ? 'bg-sky-950/30 text-sky-400 border-sky-500/20'
                                            : 'bg-[#09090B] text-[#71717A] border-[#27272A]'
                                        }`}
                                      >
                                        Classificacao: {comment.analysis.classificacao}
                                      </span>

                                      {/* Badge Sentimento */}
                                      <span
                                        className={`px-2 py-0.5 text-[10px] font-semibold rounded-full border ${
                                          comment.analysis.sentimento === 'Positivo'
                                            ? 'bg-emerald-950/30 text-emerald-400 border-emerald-500/20'
                                            : comment.analysis.sentimento === 'Negativo'
                                            ? 'bg-red-950/30 text-red-400 border-red-500/20'
                                            : 'bg-[#09090B] text-[#71717A] border-[#27272A]'
                                        }`}
                                      >
                                        Sentimento: {comment.analysis.sentimento}
                                      </span>

                                      {/* Badge Espectro */}
                                      <span
                                        className={`px-2 py-0.5 text-[10px] font-semibold rounded-full border ${
                                          comment.analysis.espectro_identificado === 'Direita/PL'
                                            ? 'bg-blue-950/30 text-blue-400 border-blue-500/20'
                                            : comment.analysis.espectro_identificado === 'Esquerda/PT'
                                            ? 'bg-rose-950/30 text-rose-400 border-rose-500/20'
                                            : comment.analysis.espectro_identificado === 'Centro/Aliado'
                                            ? 'bg-indigo-950/30 text-indigo-400 border-indigo-500/20'
                                            : 'bg-[#09090B] text-[#71717A] border-[#27272A]'
                                        }`}
                                      >
                                        Viés: {comment.analysis.espectro_identificado}
                                      </span>

                                      {/* Badge Tema */}
                                      <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full border border-[#27272A] bg-[#09090B] text-[#71717A] flex items-center gap-1">
                                        <Hash className="h-2.5 w-2.5" />
                                        Tema: {comment.analysis.tema_principal}
                                      </span>
                                    </div>

                                    {/* Resumo da IA */}
                                    <div className="flex items-start gap-1.5 text-xs text-slate-300">
                                      <Info className="h-3.5 w-3.5 text-blue-400 mt-0.5 flex-shrink-0" />
                                      <p>
                                        <strong className="text-slate-400 font-medium">Análise de Intenção: </strong>
                                        {comment.analysis.resumo}
                                      </p>
                                    </div>

                                    {/* Botão de ver JSON */}
                                    <div className="flex justify-end">
                                      <button
                                        onClick={() => setViewingJSONComment(comment)}
                                        className="text-[10px] text-[#71717A] hover:text-blue-400 flex items-center gap-1 transition font-mono"
                                      >
                                        <Terminal className="h-2.5 w-2.5" />
                                        [Ver Metadados JSON]
                                      </button>
                                    </div>
                                  </div>
                                )}

                                {/* CTA de análise pendente ou reanálise */}
                                {comment.status === 'Pendente' && (
                                  <div className="pl-9">
                                    <button
                                      onClick={() => handleAnalyzeComment(comment.id, comment.text)}
                                      disabled={isAnalyzing}
                                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#09090B] hover:bg-[#2563EB] hover:text-white text-[#A1A1AA] border border-[#27272A] flex items-center gap-1.5 shadow transition-all disabled:opacity-50 hover:border-blue-500 cursor-pointer"
                                    >
                                      {isAnalyzing ? (
                                        <RefreshCw className="h-3 w-3 animate-spin" />
                                      ) : (
                                        <Sparkles className="h-3 w-3 text-blue-400" />
                                      )}
                                      {isAnalyzing ? 'Processando IA...' : 'Analisar com IA'}
                                    </button>
                                  </div>
                                )}

                                {comment.status === 'Analisado' && (
                                  <div className="absolute bottom-3 right-3">
                                    <button
                                      onClick={() => handleAnalyzeComment(comment.id, comment.text)}
                                      disabled={isAnalyzing}
                                      className="p-1 rounded text-[#71717A] hover:text-blue-400 hover:bg-[#09090B] transition"
                                      title="Reanalisar comentário com IA"
                                    >
                                      <RefreshCw className={`h-3 w-3 ${isAnalyzing ? 'animate-spin' : ''}`} />
                                    </button>
                                  </div>
                                )}
                              </motion.article>
                            );
                          })}
                        </AnimatePresence>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* COLUNA DIREITA (1/3): FORMULÁRIO DE SIMULAÇÃO E PAINEL TÁTICO */}
              <div className="space-y-6">
                {/* CARD DE SINCRONIZAÇÃO EM TEMPO REAL COM O INSTAGRAM DE RICARDO FERRAÇO */}
                <div className="bg-[#18181B] border border-[#27272A] rounded-2xl p-5 space-y-4">
                  <div className="flex items-center gap-2 pb-3 border-b border-[#27272A]">
                    <div className="p-1.5 rounded-lg bg-[#09090B] text-blue-400 border border-[#27272A] relative">
                      <Instagram className="h-4 w-4" />
                      <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                    </div>
                    <div>
                      <h3 className="font-bold text-[#FAFAFA] text-sm flex items-center gap-1.5">
                        Conexão Feed Oficial
                      </h3>
                      <p className="text-xs text-[#71717A]">Sincronize com o Instagram do Ricardo Ferraço</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#A1A1AA] uppercase tracking-wider mb-1 font-mono">
                        Conta Alvo (Instagram)
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-2 text-xs text-[#71717A] font-mono">@</span>
                        <input
                          type="text"
                          value="ricardoferraco"
                          disabled
                          className="w-full pl-7 pr-3 py-1.5 text-xs rounded-lg border bg-[#09090B]/60 border-[#27272A] text-[#FAFAFA]/70 font-mono select-none"
                        />
                      </div>
                      <p className="text-[10px] text-[#71717A] mt-1">
                        Sincronizando com <a href="https://www.instagram.com/ricardoferraco/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">instagram.com/ricardoferraco</a>
                      </p>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-[#A1A1AA] uppercase tracking-wider mb-1 font-mono">
                        Volume de Comentários a Importar
                      </label>
                      <select
                        value={syncLimit}
                        onChange={(e) => setSyncLimit(Number(e.target.value))}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border bg-[#09090B] border-[#27272A] text-[#E4E4E7] focus:outline-none focus:border-[#2563EB]/80 transition cursor-pointer font-sans"
                      >
                        <option value={10}>Importar 10 comentários</option>
                        <option value={20}>Importar 20 comentários (Padrão)</option>
                        <option value={40}>Importar 40 comentários</option>
                        <option value={60}>Importar todos disponíveis (60+)</option>
                      </select>
                      <p className="text-[9px] text-[#71717A] mt-1">
                        Selecione a quantidade de comentários que deseja importar da publicação ativa.
                      </p>
                    </div>

                    {/* SUCESSO / ERRO */}
                    {syncSuccess && (
                      <div className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-800/40 text-[11px] text-emerald-400 leading-relaxed font-sans">
                        {syncSuccess}
                      </div>
                    )}
                    {syncError && (
                      <div className="p-2.5 rounded-lg bg-red-950/20 border border-red-800/40 text-[11px] text-red-400 leading-relaxed font-sans">
                        {syncError}
                      </div>
                    )}

                    {/* BOTÕES DE AÇÃO */}
                    <button
                      onClick={handleSyncInstagram}
                      disabled={isSyncing}
                      className="w-full py-2 rounded-lg text-xs font-semibold bg-[#2563EB] hover:bg-[#1D4ED8] text-white flex items-center justify-center gap-1.5 shadow-lg shadow-[#2563EB]/10 active:scale-95 transition cursor-pointer disabled:opacity-50 font-sans"
                    >
                      {isSyncing ? (
                        <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <RefreshCw className="h-3.5 w-3.5" />
                      )}
                      {isSyncing ? 'Sincronizando Feed...' : 'Sincronizar Comentários'}
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowAdvancedSync(!showAdvancedSync)}
                      className="w-full text-center text-[10px] text-[#71717A] hover:text-[#FAFAFA] transition font-mono uppercase tracking-wider"
                    >
                      {showAdvancedSync ? 'Ocultar Opções de Produção ▲' : 'Opções de Produção (Graph API) ▼'}
                    </button>

                    {showAdvancedSync && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="space-y-3 pt-2 border-t border-[#27272A] text-left"
                      >
                        <div>
                          <label className="block text-[10px] font-semibold text-[#A1A1AA] uppercase tracking-wider mb-1 font-mono">
                            User/Page Access Token
                          </label>
                          <input
                            type="password"
                            placeholder="Insira seu Token do Facebook Graph..."
                            value={syncAccessToken}
                            onChange={(e) => setSyncAccessToken(e.target.value)}
                            className="w-full px-3 py-1.5 text-xs rounded-lg border bg-[#09090B] border-[#27272A] text-[#FAFAFA] placeholder-[#71717A] focus:outline-none focus:border-[#2563EB]/80 transition font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-semibold text-[#A1A1AA] uppercase tracking-wider mb-1 font-mono">
                            Instagram Business Account ID
                          </label>
                          <input
                            type="text"
                            placeholder="17841401234567890"
                            value={syncBusinessId}
                            onChange={(e) => setSyncBusinessId(e.target.value)}
                            className="w-full px-3 py-1.5 text-xs rounded-lg border bg-[#09090B] border-[#27272A] text-[#FAFAFA] placeholder-[#71717A] focus:outline-none focus:border-[#2563EB]/80 transition font-mono"
                          />
                        </div>
                        <div className="p-2.5 rounded-lg bg-[#09090B] border border-[#27272A] text-[9px] text-[#71717A] leading-relaxed">
                          Se configurados, os comentários serão obtidos em tempo real via chamadas HTTP diretas para a API oficial do Facebook Graph. Do contrário, a IA realizará buscas via Search Grounding sobre as pautas mais recentes do feed.
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* CARD DE ADIÇÃO / SIMULADOR DE COMENTÁRIOS */}
                <div className="bg-[#18181B] border border-[#27272A] rounded-2xl p-5 space-y-4">
                  <div className="flex items-center gap-2 pb-3 border-b border-[#27272A]">
                    <div className="p-1.5 rounded-lg bg-[#09090B] text-blue-400 border border-[#27272A]">
                      <Instagram className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#FAFAFA] text-sm">Simulador de Inbox</h3>
                      <p className="text-xs text-[#71717A]">Insira comentários e teste a classificação</p>
                    </div>
                  </div>

                  <form onSubmit={handleAddComment} className="space-y-3.5">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#A1A1AA] uppercase tracking-wider mb-1 font-mono">
                        Nome de Usuário (Instagram)
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-2 text-xs text-[#71717A] font-mono">@</span>
                        <input
                          type="text"
                          placeholder="capixaba_ativo"
                          value={customUsername}
                          onChange={(e) => setCustomUsername(e.target.value)}
                          className="w-full pl-7 pr-3 py-1.5 text-xs rounded-lg border bg-[#09090B] border-[#27272A] text-[#FAFAFA] placeholder-[#71717A] focus:outline-none focus:border-[#2563EB]/80 transition font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="block text-[11px] font-semibold text-[#A1A1AA] uppercase tracking-wider font-mono">
                          Texto do Comentário
                        </label>
                        <span className="text-[10px] text-[#71717A] font-mono">{customCommentText.length} carac.</span>
                      </div>
                      <textarea
                        rows={3}
                        placeholder="Escreva aqui uma mensagem simulando críticas, apoios ou ataques políticos ao governo do ES..."
                        value={customCommentText}
                        onChange={(e) => setCustomCommentText(e.target.value)}
                        required
                        className="w-full p-3 text-xs rounded-lg border bg-[#09090B] border-[#27272A] text-[#FAFAFA] placeholder-[#71717A] focus:outline-none focus:border-[#2563EB]/80 transition resize-none leading-relaxed font-sans"
                      />
                    </div>

                    {/* Auto analyze toggle */}
                    <div className="flex items-center justify-between py-1.5 px-2 bg-[#09090B]/60 rounded-lg border border-[#27272A]">
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-3.5 w-3.5 text-blue-400" />
                        <div>
                          <p className="text-[10px] font-bold text-slate-300 font-mono">Análise Automática</p>
                          <p className="text-[8px] text-[#71717A]">Executa a IA do Gemini imediatamente</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setInstantAnalyze(!instantAnalyze)}
                        className={`w-9 h-5 rounded-full p-0.5 transition-colors focus:outline-none ${
                          instantAnalyze ? 'bg-[#2563EB]' : 'bg-[#27272A]'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded-full bg-white transition-transform ${
                            instantAnalyze ? 'transform translate-x-4' : ''
                          }`}
                        />
                      </button>
                    </div>

                    <button
                      type="submit"
                      disabled={isAddingLoading}
                      className="w-full py-2 rounded-lg text-xs font-semibold bg-[#2563EB] hover:bg-[#1D4ED8] text-white flex items-center justify-center gap-1.5 shadow-lg shadow-[#2563EB]/10 active:scale-95 transition cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Adicionar Comentário
                    </button>
                  </form>

                  {/* PRESET TEMPLATES RAPIDOS */}
                  <div className="pt-3 border-t border-[#27272A]">
                    <p className="text-[10px] font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2 font-mono">
                      Injetores de Teste Rápido
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {PRESET_SIMULATION_TEMPLATES.map((tpl, i) => (
                        <button
                          key={i}
                          onClick={() => handleApplyTemplate(tpl.text)}
                          className="px-2 py-1 rounded bg-[#09090B] hover:bg-[#1C1C1F] text-[10px] text-[#A1A1AA] hover:text-[#FAFAFA] transition border border-[#27272A] flex items-center gap-0.5 cursor-pointer font-sans"
                        >
                          <ArrowRight className="h-2 w-2" />
                          {tpl.title}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* PAINEL TÁTICO POLÍTICO */}
                <div className="bg-[#18181B] border border-[#27272A] rounded-2xl p-5 space-y-4">
                  <div className="flex items-center gap-2 pb-3 border-b border-[#27272A]">
                    <div className="p-1.5 rounded-lg bg-[#09090B] text-blue-400 border border-[#27272A]">
                      <Terminal className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#FAFAFA] text-sm">Painel Tático Político</h3>
                      <p className="text-xs text-[#71717A]">Distribuição ideológica das interações</p>
                    </div>
                  </div>

                  {/* Espectro Metricas Visual */}
                  <div className="space-y-3.5">
                    <div className="p-3 bg-[#09090B]/70 border border-[#27272A]/80 rounded-xl">
                      <h4 className="text-[11px] font-bold text-[#A1A1AA] uppercase tracking-wider mb-2 flex justify-between items-center font-mono">
                        <span>Alinhamento Estadual</span>
                        <span className="text-[10px] text-blue-400 font-mono">MDB Centro</span>
                      </h4>
                      <p className="text-[11px] text-[#E4E4E7] leading-relaxed">
                        Ricardo Ferraço (MDB) atua como fiador da estabilidade de centro no Espírito Santo, alinhado com Renato Casagrande (PSB). O monitoramento separa críticas construtivas locais de ataques polarizados nacionais coordenados.
                      </p>
                    </div>

                    {/* Barra de Distribuição de classificação */}
                    <div className="space-y-2">
                      <h4 className="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-wider font-mono">
                        Volumetria por Classificação
                      </h4>
                      <div className="space-y-1.5">
                        {Object.entries(stats.classificacoes).map(([name, count]) => {
                          const pct = stats.analisados > 0 ? (count / stats.analisados) * 100 : 0;
                          return (
                            <div key={name} className="text-[11px]">
                              <div className="flex justify-between text-[#E4E4E7] font-medium">
                                <span className="truncate">{name}</span>
                                <span className="font-mono text-[#71717A]">{count} ({Math.round(pct)}%)</span>
                              </div>
                              <div className="w-full bg-[#09090B] h-1 rounded-full overflow-hidden mt-0.5">
                                <div
                                  style={{ width: `${pct}%` }}
                                  className={`h-full ${
                                    name === 'Apoio'
                                      ? 'bg-emerald-500'
                                      : name === 'Crítica Administrativa'
                                      ? 'bg-amber-500'
                                      : name === 'Ataque Ideológico'
                                      ? 'bg-rose-500'
                                      : name === 'Dúvida/Solicitação'
                                      ? 'bg-blue-400'
                                      : 'bg-zinc-500'
                                  }`}
                                ></div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          /* GUIA DE INTEGRAÇÃO OFICIAL COM INSTAGRAM GRAPH API */
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#18181B] border border-[#27272A] rounded-2xl p-6 sm:p-8 space-y-6 max-w-4xl mx-auto"
          >
            <div className="flex items-center gap-3 pb-4 border-b border-[#27272A]">
              <div className="h-10 w-10 rounded-xl bg-[#09090B] border border-[#27272A] text-blue-400 flex items-center justify-center">
                <Settings className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#FAFAFA]">Guia de Integração Oficial - Instagram Graph API</h2>
                <p className="text-xs text-[#71717A]">
                  Como sincronizar este dashboard de curadoria com a conta oficial do Ricardo Ferraço em produção.
                </p>
              </div>
            </div>

            <div className="prose prose-invert prose-xs text-[#E4E4E7] leading-relaxed space-y-6">
              <p>
                Este painel de curadoria está pronto para receber dados em tempo real da Graph API do Facebook. Siga os 3 passos abaixo para realizar a conexão real dos webhooks do Instagram com o backend do Next.js.
              </p>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="h-6 w-6 rounded-full bg-[#09090B] border border-[#27272A] text-blue-400 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5 font-mono">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-[#FAFAFA] text-sm">Criar Aplicativo no Meta for Developers</h4>
                    <p className="text-xs text-[#A1A1AA] mt-1">
                      Acesse <a href="https://developers.facebook.com/" target="_blank" className="text-blue-400 underline hover:text-blue-300">developers.facebook.com</a> e crie um App do tipo <strong>Consumidor</strong> ou <strong>Negócios</strong>. Vincule o app à página do Facebook associada à conta profissional do Ricardo Ferraço no Instagram.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-6 w-6 rounded-full bg-[#09090B] border border-[#27272A] text-blue-400 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5 font-mono">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-[#FAFAFA] text-sm">Obter Tokens e Permissões</h4>
                    <p className="text-xs text-[#A1A1AA] mt-1">
                      Gere um <strong>Page Access Token</strong> permanente com as seguintes permissões exigidas pela API:
                    </p>
                    <ul className="list-disc pl-5 text-xs text-[#A1A1AA] mt-1 space-y-1 font-sans">
                      <li><code className="bg-[#09090B] px-1 py-0.5 rounded text-blue-400 border border-[#27272A] font-mono text-[10px]">instagram_basic</code>: Permite listar contas integradas.</li>
                      <li><code className="bg-[#09090B] px-1 py-0.5 rounded text-blue-400 border border-[#27272A] font-mono text-[10px]">instagram_manage_comments</code>: Necessário para ler, listar e responder comentários.</li>
                    </ul>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-6 w-6 rounded-full bg-[#09090B] border border-[#27272A] text-blue-400 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5 font-mono">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-[#FAFAFA] text-sm">Configurar Webhooks (Tempo Real)</h4>
                    <p className="text-xs text-[#A1A1AA] mt-1">
                      Nas configurações de Webhook do seu aplicativo da Meta, selecione o escopo <strong>Instagram</strong> e assine o campo <strong>comments</strong>. Aponte a URL de retorno para o seu endpoint de webhook do Next.js (ex: <code className="bg-[#09090B] px-1 text-blue-400 border border-[#27272A]">https://seu-dominio.com/api/webhooks/instagram</code>).
                    </p>
                  </div>
                </div>
              </div>

              {/* Bloco de Código Exemplo para Webhook */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-blue-400 text-xs flex items-center gap-1.5 font-mono">
                    <Terminal className="h-3.5 w-3.5" />
                    app/api/webhooks/instagram/route.ts
                  </h4>
                  <span className="text-[10px] text-[#71717A] font-mono">Exemplo Node.js (Next.js)</span>
                </div>
                <pre className="bg-[#09090B] p-4 rounded-xl border border-[#27272A] overflow-x-auto text-[10px] sm:text-xs text-[#E4E4E7] font-mono leading-relaxed">
{`import { NextRequest, NextResponse } from "next/server";

// 1. Verificação de Webhook exigida pelo Facebook
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  const VERIFY_TOKEN = process.env.META_WEBHOOK_VERIFY_TOKEN;

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    return new NextResponse(challenge, { status: 200 });
  }
  return new NextResponse("Forbidden", { status: 403 });
}

// 2. Recebimento do comentário em tempo real
export async function POST(req: NextRequest) {
  const payload = await req.json();

  // Garante que o payload contém alterações no instagram_comments
  if (payload.object === "instagram") {
    for (const entry of payload.entry) {
      for (const change of entry.changes) {
        if (change.field === "comments") {
          const { id, text, username } = change.value;
          
          // Chame a API de análise de IA construída (/api/analyze)
          // E persista o resultado da curadoria no banco de dados da campanha
          console.log(\`Novo comentário de @\${username}: "\${text}"\`);
        }
      }
    }
  }

  return NextResponse.json({ status: "success" }, { status: 200 });
}`}
                </pre>
              </div>

              <div className="p-4 rounded-xl bg-[#09090B]/40 border border-[#27272A] text-xs text-[#A1A1AA] space-y-1.5">
                <p className="font-bold text-[#FAFAFA] font-mono text-[11px] uppercase tracking-wider">Dica de Segurança:</p>
                <p className="mt-1">
                  Sempre configure chaves secretas como o <code className="bg-[#09090B] px-1 py-0.5 rounded text-[#FAFAFA] border border-[#27272A] font-mono text-[10px]">META_WEBHOOK_VERIFY_TOKEN</code> e o <code className="bg-[#09090B] px-1 py-0.5 rounded text-[#FAFAFA] border border-[#27272A] font-mono text-[10px]">GEMINI_API_KEY</code> no painel de segredos da sua plataforma de hospedagem ou arquivo <code className="bg-[#09090B] px-1 py-0.5 rounded text-[#FAFAFA] border border-[#27272A] font-mono text-[10px]">.env</code> de produção. Nunca exponha essas chaves nos scripts do cliente.
                </p>
              </div>
            </div>
          </motion.section>
        )}
      </main>

      {/* FOOTER DA APLICAÇÃO */}
      <footer className="border-t border-[#27272A] bg-[#09090B] text-[#71717A] text-xs py-6 mt-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© 2026 Gabinete Digital Ricardo Ferraço (MDB - Espírito Santo). Todos os direitos reservados.</p>
          <div className="flex items-center gap-4 text-[#A1A1AA]">
            <span>Tecnologia: Next.js App Router & Google Gemini AI</span>
            <span>•</span>
            <button
              onClick={handleClearAll}
              className="text-red-400/80 hover:text-red-400 hover:underline transition bg-transparent border-none cursor-pointer"
            >
              Zerar Base de Dados Local
            </button>
          </div>
        </div>
      </footer>

      {/* MODAL / SLIDE-OVER: VER METADADOS JSON DETALHADOS DA IA */}
      {viewingJSONComment && (
        <div className="fixed inset-0 bg-[#09090B]/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-[#18181B] border border-[#27272A] rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl flex flex-col"
          >
            <div className="p-4 border-b border-[#27272A] flex justify-between items-center bg-[#09090B]/50">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-blue-400" />
                <h3 className="font-bold text-sm text-[#FAFAFA] font-mono">
                  Payload JSON da IA (@{viewingJSONComment.username})
                </h3>
              </div>
              <button
                onClick={() => setViewingJSONComment(null)}
                className="p-1 rounded-lg text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#1C1C1F] transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto max-h-[400px] bg-[#09090B] text-emerald-400 font-mono text-xs leading-relaxed border-b border-[#27272A] select-all">
              <pre>{JSON.stringify(viewingJSONComment.analysis, null, 2)}</pre>
            </div>
            <div className="p-4 bg-[#18181B]/50 flex justify-end gap-2">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(JSON.stringify(viewingJSONComment.analysis, null, 2));
                  setCopiedId(viewingJSONComment.id);
                  setTimeout(() => setCopiedId(null), 2000);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-white text-xs font-semibold transition cursor-pointer ${
                  copiedId === viewingJSONComment.id ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-[#2563EB] hover:bg-[#1D4ED8]'
                }`}
              >
                {copiedId === viewingJSONComment.id ? 'Copiado!' : 'Copiar JSON'}
              </button>
              <button
                onClick={() => setViewingJSONComment(null)}
                className="px-3.5 py-1.5 rounded-lg bg-[#27272A] hover:bg-[#3F3F46] text-[#E4E4E7] text-xs font-semibold transition cursor-pointer"
              >
                Fechar
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
