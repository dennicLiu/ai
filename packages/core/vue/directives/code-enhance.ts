import type { ObjectDirective } from 'vue'
import type { HLJSApi, HeaderLabels } from '../enhancers/code'
import { enhanceCodeBlocksWithin } from '../enhancers/code'

export type CodeDirectiveBinding = {
  hljs?: HLJSApi
  labels?: HeaderLabels
}

function apply(el: HTMLElement, hljs?: HLJSApi, labels?: HeaderLabels) {
  enhanceCodeBlocksWithin(el, hljs, labels)
}

export const vCodeEnhance: ObjectDirective<HTMLElement, CodeDirectiveBinding | undefined> = {
  mounted(el, binding) {
    const v = binding?.value
    apply(el, v?.hljs, v?.labels)
  },
  updated(el, binding) {
    const v = binding?.value
    apply(el, v?.hljs, v?.labels)
  },
}