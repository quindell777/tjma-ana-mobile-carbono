import { graus, sum, type Grau, type TaskRow } from '@/data/pje'

export interface FlatTask extends TaskRow {
  grau: Grau['id']
  grauTitle: string
  perfil: string
  kind: 'tarefa' | 'assinar' | 'minha'
}

export const allTasks: FlatTask[] = graus.flatMap((g) =>
  g.perfis.flatMap((p) => [
    ...p.tarefas.map((t) => ({ ...t, grau: g.id, grauTitle: g.title, perfil: p.label, kind: 'tarefa' as const })),
    ...p.assinar.map((t) => ({ ...t, grau: g.id, grauTitle: g.title, perfil: p.label, kind: 'assinar' as const })),
    ...p.minhas.map((t) => ({ ...t, grau: g.id, grauTitle: g.title, perfil: p.label, kind: 'minha' as const })),
  ]),
)

export const totals = {
  primeiro: sum(allTasks.filter((t) => t.grau === '1' && t.kind === 'tarefa')),
  segundo: sum(allTasks.filter((t) => t.grau === '2' && t.kind === 'tarefa')),
  assinar: sum(allTasks.filter((t) => t.kind === 'assinar')),
  minhas: sum(allTasks.filter((t) => t.kind === 'minha')),
}

export function shortPerfil(label: string) {
  const parts = label.split(' / ')
  return parts.length > 1 ? parts.slice(1).join(' · ') : label
}

export function tasksFor(grau: '1' | '2') {
  return allTasks.filter((t) => t.grau === grau && t.kind === 'tarefa').sort((a, b) => b.count - a.count)
}

export function greeting(date = new Date()) {
  const h = date.getHours()
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'
}

export function todayLabel(date = new Date()) {
  const s = date.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })
  return s.charAt(0).toUpperCase() + s.slice(1)
}

export { graus, sum }
export { fmt } from '@/data/pje'
