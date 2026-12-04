import {
  BarChart3, Bell, BookMarked, BookOpen, EyeOff, FileStack, KeyRound, MessageCircle, Network, PenLine, Share2, Wallet,
  type LucideIcon,
} from 'lucide-react'
import type { ComponentType } from 'react'
import { Alertas } from './tools/Alertas'
import { AnalisadorLotes } from './tools/AnalisadorLotes'
import { Anonimizacoes } from './tools/Anonimizacoes'
import { Credenciais } from './tools/Credenciais'
import { Indicadores } from './tools/Indicadores'
import { MeuStatus } from './tools/MeuStatus'
import { Minutadora } from './tools/Minutadora'
import { MultiAgent } from './tools/MultiAgent'
import { Prompts } from './tools/Prompts'
import { Synapses } from './tools/Synapses'

export interface Tool {
  slug: string
  label: string
  short: string
  desc: string
  icon: LucideIcon
  group: 'ia' | 'acervo' | 'conta'
  /** Tela da ferramenta; o Assistente é desenhado por cada versão. */
  Screen?: ComponentType
}

/** Todas as ferramentas do Sistema ANA — cada uma tem rota e tela própria. */
export const TOOLS: Tool[] = [
  { slug: 'assistente', label: 'Assistente ANA', short: 'ANA', desc: 'Converse, pesquise e peça minutas', icon: MessageCircle, group: 'ia' },
  { slug: 'minutadora', label: 'ANA Minutadora', short: 'Minutas', desc: 'Gere despachos, decisões e sentenças', icon: PenLine, group: 'ia', Screen: Minutadora },
  { slug: 'multi-agent', label: 'Multi-Agent', short: 'Agentes', desc: 'Fluxos com vários agentes em sequência', icon: Share2, group: 'ia', Screen: MultiAgent },
  { slug: 'synapses', label: 'ANA Synapses', short: 'Synapses', desc: 'Notas que viram contexto para a ANA', icon: Network, group: 'ia', Screen: Synapses },
  { slug: 'analisador-lotes', label: 'Analisador em Lotes', short: 'Lotes', desc: 'Leia dezenas de autos de uma vez', icon: FileStack, group: 'acervo', Screen: AnalisadorLotes },
  { slug: 'anonimizacoes', label: 'Anonimizações', short: 'Anonimizar', desc: 'Oculte CPF, nomes e contatos', icon: EyeOff, group: 'acervo', Screen: Anonimizacoes },
  { slug: 'meus-prompts', label: 'Meus prompts', short: 'Meus', desc: 'Suas coleções pessoais', icon: BookOpen, group: 'acervo', Screen: () => <Prompts source="meus" /> },
  { slug: 'prompts-tjma', label: 'Prompts do TJMA', short: 'TJMA', desc: 'Biblioteca revisada pelo tribunal', icon: BookMarked, group: 'acervo', Screen: () => <Prompts source="tjma" /> },
  { slug: 'indicadores', label: 'Painel de indicadores', short: 'Indicadores', desc: 'Produtividade da ANA na unidade', icon: BarChart3, group: 'conta', Screen: Indicadores },
  { slug: 'alertas', label: 'Alertas agendados', short: 'Alertas', desc: 'Avisos de prazos e novidades', icon: Bell, group: 'conta', Screen: Alertas },
  { slug: 'credenciais', label: 'Credenciais', short: 'Acesso', desc: 'PJe, DigiDoc e 2FA automático', icon: KeyRound, group: 'conta', Screen: Credenciais },
  { slug: 'meu-status', label: 'Meu status', short: 'Status', desc: 'Sua cota e seu uso no mês', icon: Wallet, group: 'conta', Screen: MeuStatus },
]

export const GROUPS: Record<Tool['group'], string> = { ia: 'Inteligência', acervo: 'Acervo e textos', conta: 'Gestão e conta' }

export const toolBySlug = (slug?: string) => TOOLS.find((t) => t.slug === slug)
