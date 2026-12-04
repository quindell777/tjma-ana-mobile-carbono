import { ArrowLeft } from 'lucide-react'
import { Link, Navigate } from 'react-router-dom'
import { useTool } from '../kit'
import { TOOLS } from '../tools'
import { mono } from './brand'
import { BASE } from './config'

/** Ferramenta m7: cabeçalho técnico com código da ferramenta, título leve. */
export function ToolPage() {
  const tool = useTool()
  if (!tool?.Screen) return <Navigate to={BASE + '/inicio'} replace />
  const code = `T-${String(TOOLS.indexOf(tool) + 1).padStart(2, '0')}`
  return (
    <div className="anim-fade flex flex-col pb-6">
      <header className="safe-top sticky top-0 z-30 flex items-center justify-between border-b-[0.5px] border-line bg-canvas/85 px-4 py-3 backdrop-blur-xl">
        <Link to={BASE + '/inicio'} className={`${mono} flex items-center gap-2 text-ink-black`}><ArrowLeft size={15} strokeWidth={1.3} /> Painéis</Link>
        <span className={mono}>{code}</span>
      </header>
      <div className="px-5">
        <tool.icon size={22} strokeWidth={1.1} className="mt-6 text-brand-600" />
        <h1 className="mt-3 text-[34px] leading-[1.02]">{tool.label}</h1>
        <p className="mt-2 mb-7 border-b-[0.5px] border-line pb-6 text-[15px] font-w300 text-slate-gray">{tool.desc}</p>
        <tool.Screen />
      </div>
    </div>
  )
}
