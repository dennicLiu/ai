import { h, defineComponent } from 'vue'
import type { HLJSApi } from '../enhancers/code'
import type { KatexLike } from '../enhancers/math'
import { vMessageEnhance } from '../directives/message-enhance'

export default defineComponent({
  name: 'ChatMessageContent',
  directives: { 'message-enhance': vMessageEnhance },
  props: {
    html: { type: String, required: true },
    hljs: { type: Object as () => HLJSApi | undefined, required: false },
    katex: { type: Object as () => KatexLike | undefined, required: false },
    labels: { type: Object as () => { copyLabel?: string; copiedLabel?: string } | undefined, required: false },
  },
  setup(props) {
    const binding = {
      hljs: props.hljs,
      katex: props.katex,
      labels: props.labels,
      selectors: { htmlContainers: '.message-content > div' },
    }

    return () =>
      h(
        'div',
        { class: 'message-content', 'v-message-enhance': binding as any },
        [h('div', { innerHTML: props.html })],
      )
  },
})