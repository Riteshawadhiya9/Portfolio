import { createChatHandler } from '../../server/assistant/api.mjs'

const handle = createChatHandler()

export default async function chat(request, context) {
  return handle(request, { visitor: context.ip || 'unknown' })
}
