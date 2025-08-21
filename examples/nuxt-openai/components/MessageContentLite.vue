<script setup lang="ts">
import { computed } from 'vue'
import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js'
import 'highlight.js/styles/github.min.css'

const props = defineProps<{ content: string }>()

const md = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: true,
  highlight: (code: string, lang: string) => {
    try {
      if (lang && hljs.getLanguage(lang)) {
        const { value } = hljs.highlight(code, { language: lang })
        return `<pre><code class="hljs language-${lang}">${value}</code></pre>`
      }
      const { value } = hljs.highlightAuto(code)
      return `<pre><code class="hljs">${value}</code></pre>`
    } catch {
      return `<pre><code class="hljs">${MarkdownIt().utils.escapeHtml(code)}</code></pre>`
    }
  }
})

const renderedHtml = computed(() => md.render(props.content || ''))
</script>

<template>
	<div class="message-content">
		<div class="prose" v-html="renderedHtml" />
	</div>
</template>

<style scoped>
.prose {
  line-height: 1.7;
  color: #1f2937;
  word-wrap: break-word;
}
.prose pre {
  overflow: auto;
  border-radius: 6px;
}
.prose code {
  background: #f3f4f6;
  padding: .1em .3em;
  border-radius: 4px;
}
</style>