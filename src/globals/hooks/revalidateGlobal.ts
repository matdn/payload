import type { GlobalAfterChangeHook } from 'payload'

import { revalidateTag } from 'next/cache'

export const revalidateGlobal = (slug: string): GlobalAfterChangeHook => ({ doc, req: { payload, context } }) => {
  if (!context.disableRevalidate) {
    const tag = `global_${slug}`

    payload.logger.info(`Revalidating global with tag: ${tag}`)
    revalidateTag(tag)
  }

  return doc
}
