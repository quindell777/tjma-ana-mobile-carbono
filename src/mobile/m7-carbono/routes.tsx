import { versionRoutes } from '../kit'
import { Assistente } from './Assistente'
import { SEG } from './config'
import { Home } from './Home'
import { Login } from './Login'
import { Shell } from './Shell'
import { ToolPage } from './ToolPage'

export const routesM7 = versionRoutes({ seg: SEG, Login, Shell, Home, Assistente, Tool: ToolPage })
