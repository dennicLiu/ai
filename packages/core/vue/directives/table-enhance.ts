import type { ObjectDirective } from 'vue'
import { enhanceTablesWithin } from '../enhancers/table'

export const vTableEnhance: ObjectDirective<HTMLElement, undefined> = {
  mounted(el) {
    enhanceTablesWithin(el)
  },
  updated(el) {
    enhanceTablesWithin(el)
  },
}