<script setup lang="ts">
import { useChat } from './use-chat';
import { ChatMessageContent } from './components'

const { messages, append, data, error, isLoading } = useChat();

// Optional demo imports for highlight.js and katex if user app provides them.
// This component will work even if they are not provided, falling back gracefully.
let hljs: any
let katex: any
try {
  // @ts-ignore - optional runtime import in examples
  hljs = (await import('highlight.js')).default
} catch {}
try {
  // @ts-ignore - optional runtime import in examples
  katex = (await import('katex')).default
} catch {}
</script>

<template>
  <div class="flex flex-col w-full max-w-md py-24 mx-auto stretch">
    <div data-testid="loading">{{ isLoading?.toString() }}</div>
    <div data-testid="error">{{ error?.toString() }}</div>
    <div data-testid="data">{{ JSON.stringify(data) }}</div>
    <div
      v-for="(m, idx) in messages"
      key="m.id"
      :data-testid="`message-${idx}`"
    >
      {{ m.role === 'user' ? 'User: ' : 'AI: ' }}
      <template v-if="m.role === 'assistant'">
        <ChatMessageContent :html="m.content as any" :hljs="hljs" :katex="katex" />
      </template>
      <template v-else>
        {{ m.content }}
      </template>
    </div>

    <button
      data-testid="button"
      @click="append({ role: 'user', content: 'hi' })"
    />
  </div>
</template>
