import type { ObjectDirective } from 'vue'
import type { KatexLike } from '../enhancers/math'
import type { HLJSApi, HeaderLabels } from '../enhancers/code'
import { renderMath } from '../enhancers/math'
import { enhanceTablesWithin } from '../enhancers/table'
import { enhanceCodeBlocksWithin } from '../enhancers/code'

export type MessageEnhanceBinding = {
  katex?: KatexLike
  hljs?: HLJSApi
  labels?: HeaderLabels
  selectors?: {
    htmlContainers?: string
  }
}

function applyAll(rootEl: HTMLElement, binding?: MessageEnhanceBinding) {
  const htmlContainers = binding?.selectors?.htmlContainers ?? '.message-content > div'
  const containers = rootEl.querySelectorAll(htmlContainers)
  if (containers.length === 0) {
    // Fallback to the root element if it itself is the html container
    const content = rootEl.innerHTML
    const processed = renderMath(content, binding?.katex)
    if (processed !== content) rootEl.innerHTML = processed
    enhanceTablesWithin(rootEl)
    enhanceCodeBlocksWithin(rootEl, binding?.hljs, binding?.labels)
    return
  }

  containers.forEach(div => {
    const el = div as HTMLElement
    const content = el.innerHTML
    const processed = renderMath(content, binding?.katex)
    if (processed !== content) el.innerHTML = processed
  })

  enhanceTablesWithin(rootEl)
  enhanceCodeBlocksWithin(rootEl, binding?.hljs, binding?.labels)
}

export const vMessageEnhance: ObjectDirective<HTMLElement, MessageEnhanceBinding | undefined> = {
  mounted(el, binding) {
    applyAll(el, binding?.value)
  },
  updated(el, binding) {
    applyAll(el, binding?.value)
  },
}