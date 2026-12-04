import { versionRoutes } from '../kit'
import { useWide } from '../useMedia'
import { Assistente as AssistenteMobile } from './Assistente'
import { SEG } from './config'
import { AssistenteDesk, HomeDesk, ToolDesk } from './Desk'
import { Home as HomeMobile } from './Home'
import { Login } from './Login'
import { Shell } from './Shell'
import { ToolPage } from './ToolPage'

/* Abaixo de 768px: painéis deslizantes de celular. A partir daí: abas no topo e grade larga. */
const Home = () => (useWide() ? <HomeDesk /> : <HomeMobile />)
const Assistente = () => (useWide() ? <AssistenteDesk /> : <AssistenteMobile />)
const Tool = () => (useWide() ? <ToolDesk /> : <ToolPage />)

export const routesM7 = versionRoutes({ seg: SEG, Login, Shell, Home, Assistente, Tool })
