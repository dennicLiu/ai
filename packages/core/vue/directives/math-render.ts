import type { ObjectDirective } from 'vue'
import type { KatexLike } from '../enhancers/math'
import { renderMath } from '../enhancers/math'

export type MathDirectiveBinding = {
  katex?: KatexLike
}

function apply(el: HTMLElement, katex?: KatexLike) {
  const content = el.innerHTML
  const processed = renderMath(content, katex)
  if (processed !== content) {
    el.innerHTML = processed
  }
}

export const vMathRender: ObjectDirective<HTMLElement, MathDirectiveBinding | undefined> = {
  mounted(el, binding) {
    apply(el, binding?.value?.katex)
  },
  updated(el, binding) {
    apply(el, binding?.value?.katex)
  },
}