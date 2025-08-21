<script setup lang="ts">
import { computed } from 'vue';
import ComplexTable from '../ComplexTable.vue';
import type { Block } from './types';

const props = defineProps<{
  blocks: Block[];
}>();

const containerClass = computed(() => 'universal-renderer');
</script>

<template>
  <div :class="containerClass">
    <template v-for="(block, idx) in blocks" :key="block.id || idx">
      <!-- Text -->
      <p
        v-if="block.type === 'text'"
        :class="block.class"
        :style="{ textAlign: block.align, whiteSpace: block.wrap ? 'pre-line' : undefined, ...(block.style || {}) }"
      >
        {{ (block as any).text }}
      </p>

      <!-- Raw HTML -->
      <div v-else-if="block.type === 'html'" :class="block.class" :style="block.style">
        <div v-html="(block as any).html" />
      </div>

      <!-- List -->
      <component
        v-else-if="block.type === 'list'"
        :is="(block as any).ordered ? 'ol' : 'ul'"
        :class="block.class"
        :style="block.style"
      >
        <li v-for="(item, i) in (block as any).items" :key="i">{{ item }}</li>
      </component>

      <!-- Code -->
      <pre v-else-if="block.type === 'code' && !(block as any).inline" :class="block.class" :style="block.style">
<code :class="(block as any).language ? `language-${(block as any).language}` : undefined">{{ (block as any).code }}</code>
      </pre>
      <code v-else-if="block.type === 'code' && (block as any).inline" :class="block.class" :style="block.style">{{ (block as any).code }}</code>

      <!-- Formula (slot for external renderer e.g., KaTeX/MathJax) -->
      <slot
        v-else-if="block.type === 'formula'"
        name="formula"
        :tex="(block as any).tex"
        :display="(block as any).display ?? true"
      >
        <!-- Fallback plain TeX -->
        <div :class="block.class" :style="block.style">{{ (block as any).tex }}</div>
      </slot>

      <!-- Table -->
      <ComplexTable
        v-else-if="block.type === 'table'"
        :schema="(block as any).schema"
        :bordered="(block as any).bordered"
        :striped="(block as any).striped"
        :hover="(block as any).hover"
        :condensed="(block as any).condensed"
        :default-align="(block as any).defaultAlign"
        :class="block.class"
        :style="block.style"
      >
        <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
          <slot :name="slotName" v-bind="slotProps" />
        </template>
      </ComplexTable>

      <!-- Image -->
      <figure v-else-if="block.type === 'image'" :class="block.class" :style="block.style">
        <img :src="(block as any).src" :alt="(block as any).alt || ''" :width="(block as any).width" :height="(block as any).height" />
        <figcaption v-if="(block as any).caption">{{ (block as any).caption }}</figcaption>
      </figure>

      <!-- Divider -->
      <hr v-else-if="block.type === 'divider'" :class="block.class" :style="block.style" />

      <!-- Badge -->
      <span
        v-else-if="block.type === 'badge'"
        :class="['ur-badge', `ur-badge--${(block as any).variant || 'neutral'}`, block.class]"
        :style="block.style"
      >
        {{ (block as any).text }}
      </span>

      <!-- Group -->
      <div
        v-else-if="block.type === 'group'"
        :class="['ur-group', block.class]"
        :style="{ display: (block as any).direction === 'horizontal' ? 'flex' : undefined, gap: (block as any).gap, ...(block.style || {}) }"
      >
        <UniversalRenderer :blocks="(block as any).blocks">
          <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
            <slot :name="slotName" v-bind="slotProps" />
          </template>
        </UniversalRenderer>
      </div>
    </template>
  </div>
</template>

<style scoped>
.universal-renderer {
  width: 100%;
}

.ur-badge {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 12px;
}

.ur-badge--neutral { background: #f3f4f6; color: #374151; }
.ur-badge--info { background: #e0f2fe; color: #0ea5e9; }
.ur-badge--success { background: #dcfce7; color: #16a34a; }
.ur-badge--warning { background: #fef9c3; color: #ca8a04; }
.ur-badge--danger { background: #fee2e2; color: #dc2626; }
</style>

