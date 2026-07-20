export type ClassificacaoType =
  | 'Apoio'
  | 'Crítica Administrativa'
  | 'Ataque Ideológico'
  | 'Neutro/Spam'
  | 'Dúvida/Solicitação';

export type SentimentoType = 'Positivo' | 'Negativo' | 'Neutro';

export type EspectroType =
  | 'Direita/PL'
  | 'Esquerda/PT'
  | 'Centro/Aliado'
  | 'Não Identificado';

export interface AIAnalysis {
  classificacao: ClassificacaoType;
  sentimento: SentimentoType;
  espectro_identificado: EspectroType;
  tema_principal: string;
  alerta_crise: boolean;
  resumo: string;
}

export interface InstagramComment {
  id: string;
  postId?: string;
  username: string;
  text: string;
  timestamp: string;
  likeCount: number;
  status: 'Pendente' | 'Analisado' | 'Erro';
  analysis?: AIAnalysis;
}

export interface DashboardStats {
  total: number;
  pendentes: number;
  analisados: number;
  alertasCrise: number;
  sentimentos: {
    positivo: number;
    negativo: number;
    neutro: number;
  };
  classificacoes: Record<ClassificacaoType, number>;
  espectros: Record<EspectroType, number>;
}
