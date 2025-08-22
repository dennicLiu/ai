import type { App } from 'vue'
import { vMessageEnhance } from './directives/message-enhance'
import { vMathRender } from './directives/math-render'
import { vCodeEnhance } from './directives/code-enhance'
import { vTableEnhance } from './directives/table-enhance'

export type AiVuePluginOptions = {
  registerDirectives?: boolean
}

export default function createAiVuePlugin(options: AiVuePluginOptions = {}) {
  return {
    install(app: App) {
      if (options.registerDirectives !== false) {
        app.directive('message-enhance', vMessageEnhance)
        app.directive('math-render', vMathRender)
        app.directive('code-enhance', vCodeEnhance)
        app.directive('table-enhance', vTableEnhance)
      }
    },
  }
}