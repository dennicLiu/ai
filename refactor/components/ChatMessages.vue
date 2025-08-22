<template>
  <div class="chat-messages" ref="messageContainer" v-loading="loading" element-loading-text="对话加载中...">
    <div
      v-for="(message, index) in messages"
      :key="index"
      class="message-wrapper"
      :class="{ 'user-message': message.role === 'user', 'ai-message': message.role === 'assistant' }"
    >
      <div v-if="message.role === 'assistant'" class="avatar ai-avatar">AI</div>

      <div class="message-content">
        <div v-html="message.content"></div>
      </div>

      <div v-if="message.role === 'user'" class="avatar user-avatar">
        <el-avatar :size="32" :src="userAvatar" style="background-color: #67c23a; color: white;">
          {{ userInitials }}
        </el-avatar>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, computed, nextTick } from 'vue'
import type { ChatMessage } from '@/types/chat'
import { useChatScroll } from '@/composables/useChatScroll'
import { useAuthStore } from '@/stores/auth'
import { wrapWithHeader } from '../utils/codeEnhance'
import { renderMath } from '../utils/renderMath'

import hljs from 'highlight.js'
import 'highlight.js/styles/atom-one-dark.css'
import 'katex/dist/katex.min.css'
const props = defineProps<{
  messages: ChatMessage[]
  loading: boolean
}>()

const messageContainer = ref<HTMLElement | null>(null)
const { scrollToBottom, setupScrollListener, removeScrollListener } = useChatScroll()
const authStore = useAuthStore()

const userAvatar = ref('')
const userInitials = computed(() => {
  if (authStore.userInfo?.empName) return authStore.userInfo.empName.charAt(0).toUpperCase()
  return 'U'
})

function applyHighlighting() {
  if (!messageContainer.value) return

  const messageContents = messageContainer.value.querySelectorAll('.message-content > div')
  messageContents.forEach(div => {
    const content = (div as HTMLElement).innerHTML
    const processed = renderMath(content)
    if (processed !== content) {
      ;(div as HTMLElement).innerHTML = processed
    }
  })
  const tables = messageContainer.value.querySelectorAll('table')
    tables.forEach(table => {
      table.classList.add('chat-table')
      if (table.parentElement?.tagName === 'PRE' || table.parentElement?.tagName === 'CODE') {
        const parent = table.parentElement
        parent.replaceWith(table.cloneNode(true))
      }
    })
  const blocks = messageContainer.value.querySelectorAll('pre code')
  blocks.forEach(code => {
    const codeEl = code as HTMLElement
    const preEl = codeEl.parentElement as HTMLElement
    hljs.highlightElement(codeEl)
    wrapWithHeader(preEl, codeEl)
  })
}

watch(
  () => [...props.messages],
  async () => {
    await nextTick()
    applyHighlighting()
    scrollToBottom(messageContainer.value)

    props.messages && props.messages.map((message: any)=>{
      console.log(message.content)

    })
  },
  { deep: true }
)

onMounted(async () => {
  setupScrollListener(messageContainer.value)
  await nextTick()
  applyHighlighting()
  scrollToBottom(messageContainer.value)
})

onUnmounted(() => {
  removeScrollListener(messageContainer.value)
})
</script>

<style scoped>
.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 10px;
  background-color: #fff;
  border-radius: 12px;
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  font-family: Arial, Helvetica, sans-serif;
  font-size: 14px;
  contain: strict;
  overflow-anchor: none;
}

.message-wrapper {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  max-width: 100%;
}

.user-message {
  flex-direction: row;
  justify-content: flex-end;
}

.ai-message {
  flex-direction: row;
  justify-content: flex-start;
}

.avatar {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ai-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #409eff;
  color: white;
  font-size:14px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-avatar {
  width: 40px;
  height: 40px;
}

.message-content {
  padding: 0px 16px;
  border-radius: 8px;
  font-size: 14px;
  max-width: 70%;
  overflow-x: auto;
  word-wrap: break-word;
}

.user-message .message-content {
  background-color: #e1f3ff;
  text-align: left;
}

.ai-message .message-content {
  background-color: #f2f2f2;
  text-align: left;
}

:deep(.katex-block) {
  margin: 0.75em 0;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 0.2em 0;
}

:deep(.katex-inline) {
  display: inline-block;
  vertical-align: middle;
  margin: 0 0.1em;
}

:deep(.katex-display) {
  margin: 0 !important;
  padding: 0.2em 0;
}

:deep(.code-box) { 
  background:#0d1117; 
  border:1px solid #30363d; 
  border-radius: 6px;
  overflow: hidden; 
}

:deep(.hljs){
  background: transparent !important;
  color:#e6edf3;         
  padding:12px;
  overflow:auto;
  line-height:1.65;
  font-size:13.5px;        
  font-weight:500;    
  -webkit-font-smoothing: subpixel-antialiased;
  -moz-osx-font-smoothing: auto;
  text-rendering: optimizeSpeed;
}

:deep(.code-header){
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:8px;
  padding:8px 12px;
  background:#161b22;
  color:#c9d1d9;
  border-bottom:1px solid #30363d;
  font-size:12px;
  line-height:1;
  border-top-left-radius: 6px; 
  border-top-right-radius: 6px;
}

:deep(.code-lang){
  font-weight:600;
  letter-spacing:.02em;
  text-transform:uppercase;
  opacity:.95;
}

:deep(.code-copy){
  appearance:none;
  cursor:pointer;
  padding:4px 10px;
  border-radius:6px;
  border:1px solid #30363d;
  background:#21262d;
  color:#c9d1d9;
  font-size:12px;
  font-weight:500;
  user-select:none;
}
:deep(.code-copy:hover){
  background:#2b3138;
  border-color:#3d444d;
  color:#ffffff;
}
:deep(.code-copy:active){ transform:translateY(1px); }

:deep(pre), :deep(code){
  background: transparent;
  color: inherit;
  font-family:
    ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
    "Liberation Mono","DejaVu Sans Mono","Cascadia Mono","JetBrains Mono",
    "Courier New", monospace;
  font-variant-ligatures: none;
  font-feature-settings: "liga" 0, "calt" 0;
  letter-spacing: 0;
  text-shadow: none;
}

:deep(.code-box), :deep(.hljs){ transform: none !important; filter: none !important; }
:deep(.code-box ::selection){ background:rgba(56,139,253,.35); color:#fff; }
:deep(.code-box ::-moz-selection){ background:rgba(56,139,253,.35); color:#fff; }


/* 表格样式 */
:deep(.chat-table) {
  width: 100%;
  border-collapse: collapse;
  margin: 12px 0;
  font-size: 0.9em;
  font-family: Arial, sans-serif;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.05);
  background-color: white;
}

:deep(.chat-table caption) {
  font-weight: bold;
  font-size: 1.1em;
  text-align: center;
  margin-bottom: 8px;
  color: #333;
}

:deep(.chat-table thead tr) {
  background-color: #409eff;
  color: #ffffff;
  text-align: center;
}

:deep(.chat-table th),
:deep(.chat-table td) {
  padding: 8px 12px;
  border: 1px solid #ddd;
}

:deep(.chat-table tbody tr) {
  border-bottom: 1px solid #dddddd;
}

:deep(.chat-table tbody tr:nth-of-type(even)) {
  background-color: #f3f3f3;
}

:deep(.chat-table tfoot tr) {
  background-color: #f9f9f9;
  font-style: italic;
  font-size: 0.9em;
}

/* 响应式 */
@media (max-width: 768px) {
  .message-content {
    max-width: 85%;
  }
  .message-wrapper {
    gap: 8px;
  }
  .ai-avatar,
  .user-avatar {
    width: 32px;
    height: 32px;
  }
  .ai-avatar {
    font-size: 20px;
  }
}
</style>