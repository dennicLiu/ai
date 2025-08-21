<template>
  <div ref="containerRef" class="code-renderer" v-html="content"></div>
  <!-- The DOM inside will be post-processed to add toolbar, line numbers and highlight -->
</template>

<script setup lang="ts">
import { onMounted, ref, watch, nextTick } from 'vue'
// highlight.js core and selected languages to keep bundle size reasonable
import hljs from 'highlight.js/lib/core'
import python from 'highlight.js/lib/languages/python'
import bash from 'highlight.js/lib/languages/bash'
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'
import json from 'highlight.js/lib/languages/json'
import xml from 'highlight.js/lib/languages/xml'
import css from 'highlight.js/lib/languages/css'
import markdown from 'highlight.js/lib/languages/markdown'

// Theme CSS (dark). You can swap to another theme if you prefer.
import 'highlight.js/styles/atom-one-dark.css'

hljs.registerLanguage('python', python)
hljs.registerLanguage('bash', bash)
hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('json', json)
hljs.registerLanguage('xml', xml)
hljs.registerLanguage('html', xml)
hljs.registerLanguage('css', css)
hljs.registerLanguage('markdown', markdown)

const props = withDefaults(defineProps<{
  content: string
  showLineNumbers?: boolean
}>(), {
  showLineNumbers: true
})

const containerRef = ref<HTMLElement | null>(null)

onMounted(enhance)
watch(() => props.content, () => enhance())

function enhance() {
  nextTick(() => {
    const root = containerRef.value
    if (!root) return

    // Clean previous wrappers to keep idempotent behavior
    root.querySelectorAll('.cr-wrapper').forEach((n) => {
      // unwrap if needed
      const pre = n.querySelector('pre')
      if (pre && n.parentElement) {
        n.parentElement.insertBefore(pre, n)
        n.remove()
      }
    })

    const blocks = root.querySelectorAll('pre > code')
    blocks.forEach((codeEl) => {
      const preEl = codeEl.parentElement as HTMLElement
      if (!preEl) return

      // Highlight only if not already highlighted
      if (!codeEl.classList.contains('hljs')) {
        try {
          hljs.highlightElement(codeEl as HTMLElement)
        } catch (_) {
          // ignore
        }
      }

      // Build wrapper with toolbar and optional line numbers
      const wrapper = document.createElement('div')
      wrapper.className = 'cr-wrapper'

      const header = document.createElement('div')
      header.className = 'cr-header'

      const langLabel = document.createElement('span')
      langLabel.className = 'cr-lang'
      langLabel.textContent = detectLanguage(codeEl) || 'Text'

      const copyBtn = document.createElement('button')
      copyBtn.className = 'cr-copy'
      copyBtn.type = 'button'
      copyBtn.textContent = 'Copy'
      copyBtn.addEventListener('click', async () => {
        try {
          const text = (codeEl as HTMLElement).innerText
          await navigator.clipboard.writeText(text)
          const original = copyBtn.textContent
          copyBtn.textContent = 'Copied'
          setTimeout(() => (copyBtn.textContent = original || 'Copy'), 1200)
        } catch (_) {
          // Fallback using selection
          const selection = window.getSelection()
          const range = document.createRange()
          range.selectNodeContents(codeEl)
          selection?.removeAllRanges()
          selection?.addRange(range)
          document.execCommand('copy')
          selection?.removeAllRanges()
        }
      })

      header.appendChild(langLabel)
      header.appendChild(copyBtn)

      const body = document.createElement('div')
      body.className = 'cr-body'

      if (props.showLineNumbers) {
        const gutter = document.createElement('div')
        gutter.className = 'cr-gutter'
        const totalLines = getLineCount(codeEl as HTMLElement)
        const frag = document.createDocumentFragment()
        for (let i = 1; i <= totalLines; i++) {
          const span = document.createElement('span')
          span.textContent = String(i)
          frag.appendChild(span)
        }
        gutter.appendChild(frag)
        body.appendChild(gutter)
      }

      body.appendChild(preEl)
      wrapper.appendChild(header)
      wrapper.appendChild(body)

      // Insert wrapper
      if (preEl.parentElement) {
        preEl.parentElement.insertBefore(wrapper, preEl)
      }
    })
  })
}

function detectLanguage(codeEl: Element): string | null {
  const classes = Array.from(codeEl.classList)
  const langClass = classes.find((c) => c.startsWith('language-') || c.startsWith('lang-'))
  if (!langClass) return null
  return langClass.replace(/^language-|^lang-/, '')
}

function getLineCount(codeEl: HTMLElement): number {
  // Normalize to avoid counting the trailing newline as an extra line
  const text = codeEl.innerText.replace(/\n$/, '')
  if (!text) return 1
  return text.split('\n').length
}
</script>

<style scoped>
.code-renderer :deep(pre) {
  margin: 0;
}

/* Wrapper */
.cr-wrapper {
  background: #1f1f1f;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  overflow: hidden;
  margin: 12px 0;
}

/* Header */
.cr-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 10px;
  background: #2b2b2b;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  font-size: 12px;
}

.cr-lang {
  color: #c9d1d9;
  opacity: 0.85;
}

.cr-copy {
  appearance: none;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.06);
  color: #e6edf3;
  border-radius: 4px;
  padding: 2px 8px;
  cursor: pointer;
}
.cr-copy:hover {
  background: rgba(255, 255, 255, 0.12);
}

/* Body with optional line numbers */
.cr-body {
  display: grid;
  grid-template-columns: auto 1fr;
}

.cr-gutter {
  user-select: none;
  text-align: right;
  padding: 8px 8px 8px 12px;
  color: #6e7681;
  background: #1b1b1b;
  border-right: 1px solid rgba(255, 255, 255, 0.06);
}
.cr-gutter span {
  display: block;
  line-height: 1.6;
}

.cr-body :deep(pre) {
  padding: 8px 12px;
  overflow: auto;
}
</style>

