import { MarkContext, useThemeClass } from '../brand'
import { Frame } from '../Frame'
import { LoginFields } from '../kit'
import { Mark, mono, Plies } from './brand'
import { BASE } from './config'
import { useWide } from '../useMedia'
import { LoginDesk } from './Desk'

/** Entrada m7: trama de carbono, lâminas 3D, tipografia leve e um único acento laranja. */
export function Login() {
  useThemeClass('theme-m7', '#0a0b0c')
  const wide = useWide()
  if (wide) return <MarkContext.Provider value={Mark}><Frame wide className="weave"><LoginDesk /></Frame></MarkContext.Provider>
  return (
    <MarkContext.Provider value={Mark}>
      <Frame backdrop="#050505" className="weave">
        <div className="safe-top safe-bottom flex min-h-dvh flex-col px-6 pt-4 pb-7">
          <div className="flex items-center justify-between">
            <Mark size={28} />
            <span className={mono}>TJMA · C-07</span>
          </div>
          <div className="-mx-6 grid place-items-center"><Plies size={300} /></div>
          <h1 className="text-[64px] leading-none font-w200 tracking-[0.18em]">ANA</h1>
          <div className="mt-3 mb-8 flex items-center gap-3">
            <span className="h-px w-8 bg-brand-600" />
            <p className={mono}>Assistente de IA do TJMA</p>
          </div>
          <LoginFields
            to={BASE + '/inicio'}
            labelCls={mono}
            inputCls="h-12 w-full rounded-[3px] border-[0.5px] border-line bg-paper-white/70 px-4 text-[16px] font-w300 outline-none focus:border-brand-600"
            buttonCls="rounded-[3px] bg-brand-600 font-mono text-[13px] tracking-[0.2em] text-on-brand"
            button="ENTRAR"
          />
        </div>
      </Frame>
    </MarkContext.Provider>
  )
}
