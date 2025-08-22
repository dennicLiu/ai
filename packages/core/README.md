# Vercel AI SDK

The Vercel AI SDK is **a library for building AI-powered streaming text and chat UIs**.

## Features

- [SWR](https://swr.vercel.app)-powered React, Svelte, Vue and Solid helpers for streaming text responses and building chat and completion UIs
- First-class support for [LangChain](https://js.langchain.com/docs) and [OpenAI](https://openai.com), [Anthropic](https://www.anthropic.com), [Cohere](https://cohere.com), [Hugging Face](https://huggingface.co), [Fireworks](https://app.fireworks.ai) and [Replicate](https://replicate.com)
- Node.js, Serverless, and [Edge Runtime](https://edge-runtime.vercel.app/) support
- Callbacks for saving completed streaming responses to a database (in the same request)

## Installation

```sh
pnpm install ai
```

View the full documentation and examples on [sdk.vercel.ai/docs](https://sdk.vercel.ai/docs)

## Example: An AI Chatbot with Next.js and OpenAI

With the Vercel AI SDK, you can build a ChatGPT-like app in just a few lines of code:

```tsx
// ./app/api/chat/route.js
import OpenAI from 'openai';
import { OpenAIStream, StreamingTextResponse } from 'ai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const runtime = 'edge';

export async function POST(req) {
  const { messages } = await req.json();
  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    stream: true,
    messages,
  });
  const stream = OpenAIStream(response);
  return new StreamingTextResponse(stream);
}
```

```tsx
// ./app/page.js
'use client';

import { useChat } from 'ai/react';

export default function Chat() {
  const { messages, input, handleInputChange, handleSubmit } = useChat();

  return (
    <div>
      {messages.map(m => (
        <div key={m.id}>
          {m.role}: {m.content}
        </div>
      ))}

      <form onSubmit={handleSubmit}>
        <input
          value={input}
          placeholder="Say something..."
          onChange={handleInputChange}
        />
      </form>
    </div>
  );
}
```

---

View the full documentation and examples on [sdk.vercel.ai/docs](https://sdk.vercel.ai/docs).

## Authors

This library is created by [Vercel](https://vercel.com) and [Next.js](https://nextjs.org) team members, with contributions from:

- Jared Palmer ([@jaredpalmer](https://twitter.com/jaredpalmer)) - [Vercel](https://vercel.com)
- Shu Ding ([@shuding\_](https://twitter.com/shuding_)) - [Vercel](https://vercel.com)
- Max Leiter ([@max_leiter](https://twitter.com/max_leiter)) - [Vercel](https://vercel.com)
- Malte Ubl ([@cramforce](https://twitter.com/cramforce)) - [Vercel](https://vercel.com)
- Justin Ridgewell ([@jridgewell](https://github.com/jridgewell)) - [Vercel](https://vercel.com)

[Contributors](https://github.com/vercel/ai/graphs/contributors)

## Vue message content enhancers (math/code/table)

- `v-message-enhance`: one-stop directive to process KaTeX, highlight.js, and table cleanup on HTML content.
- `v-math-render`, `v-code-enhance`, `v-table-enhance`: granular directives.
- `ChatMessageContent`: render-function component that applies `v-message-enhance` to a provided HTML string.

Example:

```ts
import { createApp } from 'vue'
import App from './App.vue'
import { createAiVuePlugin } from 'ai/vue'

const app = createApp(App)
app.use(createAiVuePlugin()) // registers directives globally
app.mount('#app')
```

```vue
<template>
  <div v-message-enhance="{ hljs, katex }">
    <div v-html="html" />
  </div>
</template>
```

```ts
import { ChatMessageContent } from 'ai/vue'
```

Notes:
- highlight.js and KaTeX are optional peer libs; pass them when available. The directive no-ops if not passed.
- The enhancers do not mutate behavior compared to the previous inline logic; they only modularize it for future extension.
