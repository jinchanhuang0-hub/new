import { handle } from '../qa.server.mjs'
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export const maxDuration = 150
export const POST = request => handle(request, 'b')
