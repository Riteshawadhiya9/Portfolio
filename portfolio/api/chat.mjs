import { createVercelHandler } from '../server/assistant/vercel.mjs'

const handle = createVercelHandler()

export default {
  fetch(request) {
    return handle(request)
  },
}
