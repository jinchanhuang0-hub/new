import { handle } from '../qa.server.mjs'
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export const maxDuration = 155
export const POST = request => handle(request, 'a')
export const GET = request => handle(request, 'a')
