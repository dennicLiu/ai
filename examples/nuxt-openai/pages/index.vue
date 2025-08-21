<script setup lang="ts">
import { useChat } from 'ai/vue'
import MessageContentLite from '@/components/MessageContentLite.vue'

const { messages, input, handleSubmit } = useChat()
</script>

<template>
  <div class="flex flex-col w-full max-w-md py-24 mx-auto stretch">
    <div v-for="m in messages" key="m.id" class="mb-6">
      <div class="text-sm text-gray-500 font-medium mb-1">
        {{ m.role === 'user' ? 'User' : 'AI' }}
      </div>
      <MessageContentLite :content="m.content" />
    </div>

    <form @submit="handleSubmit">
      <input
        class="fixed bottom-0 w-full max-w-md p-2 mb-8 border border-gray-300 rounded shadow-xl"
        v-model="input"
        placeholder="Say something... (支持 Markdown 代码块，如 ```js)"
      />
    </form>
  </div>
</template>
