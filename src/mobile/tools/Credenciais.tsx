import { KeyRound, RefreshCw, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { BarsSpinner } from '@/components/spell'
import { Divided, Label, Panel, Row, Toggle } from '../ui'

const initial = [
  { id: 'pje', name: 'PJe — 1º e 2º grau', user: 'giuliano.andrade', hours: 6 },
  { id: 'digidoc', name: 'DigiDoc', user: 'giuliano.andrade', hours: 3 },
]

export function Credenciais() {
  const [creds, setCreds] = useState(initial)
  const [auto, setAuto] = useState<Record<string, boolean>>({ pje: true, digidoc: true })
  const [busy, setBusy] = useState<string | null>(null)

  function renew(id: string) {
    setBusy(id)
    setTimeout(() => {
      setCreds((c) => c.map((x) => (x.id === id ? { ...x, hours: 8 } : x)))
      setBusy(null)
    }, 1200)
  }

  return (
    <div className="flex flex-col gap-5">
      <Panel className="flex items-center gap-3 bg-success-50">
        <ShieldCheck className="text-success-700" />
        <p className="text-[15px] text-success-700">As duas conexões estão ativas e protegidas por 2FA.</p>
      </Panel>
      {creds.map((c) => (
        <div key={c.id} className="flex flex-col gap-2">
          <Label>{c.name}</Label>
          <Panel>
            <Divided>
              <Row icon={<KeyRound size={18} />} title={c.user} sub="Usuário vinculado" />
              <Row title="2FA automático" sub="A ANA gera o código sozinha" right={<Toggle on={auto[c.id]} onChange={(v) => setAuto((a) => ({ ...a, [c.id]: v }))} label={`2FA automático ${c.name}`} />} />
              <div className="py-3">
                <div className="flex justify-between text-[13px] text-slate-gray">
                  <span>Token válido por mais</span>
                  <span className="font-w480 text-ink-black tabular-nums">{c.hours}h</span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-mist-gray">
                  <div className="h-1.5 rounded-full bg-brand-500 transition-[width] duration-700" style={{ width: `${(c.hours / 8) * 100}%` }} />
                </div>
              </div>
              <button onClick={() => renew(c.id)} disabled={busy === c.id} className="flex w-full items-center justify-center gap-2 py-3 text-[15px] font-w480 text-brand-700">
                {busy === c.id ? <BarsSpinner size={16} /> : <RefreshCw size={16} />} Renovar token
              </button>
            </Divided>
          </Panel>
        </div>
      ))}
    </div>
  )
}
