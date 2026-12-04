import { EyeOff } from 'lucide-react'
import { useMemo, useState } from 'react'
import { CopyButton } from '@/components/spell'
import { areaCls, Label, Panel, Primary } from '../ui'

const SAMPLE = `O autor, Sr. João Pereira da Silva, CPF 123.456.789-09, residente em São Luís, telefone (98) 98765-4321, e-mail joao.silva@email.com, ajuizou ação contra a empresa Alfa Serviços Ltda., CNPJ 12.345.678/0001-90. A Sra. Maria Souza depôs como testemunha.`

/** Regras de anonimização reais (rodam no aparelho): CPF, CNPJ, e-mail, telefone e nomes após tratamento. */
const RULES: [RegExp, string][] = [
  [/\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/g, '[CPF]'],
  [/\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b/g, '[CNPJ]'],
  [/[\w.+-]+@[\w-]+\.[\w.]+/g, '[E-MAIL]'],
  [/\(?\d{2}\)?\s?9?\d{4}-\d{4}/g, '[TELEFONE]'],
  [/\b(Sr\.|Sra\.|Dr\.|Dra\.)\s+((?:[A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç]+(?:\s+(?:da|de|do|dos|das))?\s*){1,5})/g, '$1 [NOME]'],
]

function anonymize(text: string) {
  let out = text
  let count = 0
  for (const [re, rep] of RULES) out = out.replace(re, (...m) => { count++; return rep.replace('$1', m[1] ?? '') + (rep.includes('[NOME]') ? ' ' : '') })
  return { out: out.replace(/\s+([,.])/g, '$1').replace(/ {2,}/g, ' '), count }
}

export function Anonimizacoes() {
  const [text, setText] = useState(SAMPLE)
  const [result, setResult] = useState<{ out: string; count: number } | null>(null)
  const parts = useMemo(() => result?.out.split(/(\[[A-ZÇ-]+\])/g) ?? [], [result])
  return (
    <div className="flex flex-col gap-4">
      <textarea value={text} onChange={(e) => { setText(e.target.value); setResult(null) }} aria-label="Texto para anonimizar" className={areaCls + ' min-h-44 text-[15px]'} />
      <Primary onClick={() => setResult(anonymize(text))}><EyeOff size={16} /> Anonimizar</Primary>
      {result && (
        <>
          <Label>{result.count} dados pessoais ocultados</Label>
          <Panel className="anim-rise">
            <div className="flex justify-end"><CopyButton value={result.out} size="sm" /></div>
            <p className="text-[15px] leading-relaxed">
              {parts.map((p, i) => (/^\[[A-ZÇ-]+\]$/.test(p) ? <mark key={i} className="rounded-md bg-brand-100 px-1 font-mono text-[13px] text-brand-800">{p}</mark> : <span key={i}>{p}</span>))}
            </p>
          </Panel>
        </>
      )}
    </div>
  )
}
