<script setup lang="ts">
import UniversalRenderer from './components/universal/UniversalRenderer.vue';

const blocks = [
  { type: 'text', text: '全球主要城市气候与人口数据（2023）', class: 'title', style: { fontWeight: 600, fontSize: '18px' } },
  { type: 'divider' },
  {
    type: 'table',
    schema: {
      caption: '气候与人口数据',
      thead: [
        [
          { text: '城市', rowspan: 2, isHeader: true },
          { text: '气候特征', colspan: 3, isHeader: true },
          { text: '人口（百万）', rowspan: 2, isHeader: true },
          { text: '备注', rowspan: 2, isHeader: true },
        ],
        [
          { text: '年均温 (℃)', isHeader: true },
          { text: '年降水量 (mm)', isHeader: true },
          { text: '极端高温 (℃)', isHeader: true },
        ],
      ],
      tbody: [
        [
          { text: '东京' },
          { text: 15.4 },
          { text: 1500 },
          { text: 39.5 },
          { text: 37.4 },
          { html: '* 数据来源：世界气象组织<br>** 人口统计：联合国数据库', rowspan: 2, wrap: true, align: 'left' },
        ],
        [
          { text: '开罗' },
          { text: 21.8 },
          { text: 25 },
          { text: 46.6 },
          { text: 20.9 },
        ],
        [
          { text: '新加坡' },
          { text: 27.2 },
          { text: 2400 },
          { text: 36.7 },
          { text: 5.7 },
          { slotKey: 'climateTag', text: '热带雨林气候' },
        ],
      ],
      tfoot: [
        [{ colspan: 6, align: 'left', html: '<strong>注：</strong>说明...'}],
      ],
      tableAttrs: { border: 1 },
    },
    bordered: true,
  },
  { type: 'divider' },
  {
    type: 'group',
    direction: 'horizontal',
    gap: '12px',
    blocks: [
      { type: 'badge', text: '信息', variant: 'info' },
      { type: 'badge', text: '成功', variant: 'success' },
      { type: 'badge', text: '警告', variant: 'warning' },
      { type: 'badge', text: '危险', variant: 'danger' },
    ],
  },
  { type: 'divider' },
  { type: 'formula', tex: 'i\\hbar\\frac{\\partial}{\\partial t} \\Psi(\\mathbf{r},t)=\\left[-\\frac{\\hbar^2}{2m}\\nabla^2+V(\\mathbf{r},t)\\right]\\Psi(\\mathbf{r},t)', display: true },
  { type: 'code', language: 'python', code: 'import pandas as pd\nimport numpy as np\nprint("Hello World")' },
];
</script>

<template>
  <UniversalRenderer :blocks="blocks">
    <template #climateTag="{ cell }">
      <span style="display: inline-block; padding: 2px 6px; border-radius: 12px; background:#eef6ff; color:#1976d2; font-size: 12px;">{{ cell.text }}</span>
    </template>
    <template #formula="{ tex, display }">
      <!-- 若项目接入 KaTeX 或 MathJax，这里替换为对应渲染器 -->
      <div :style="{ fontFamily: 'monospace', whiteSpace: 'pre-wrap' }">{{ tex }}</div>
    </template>
  </UniversalRenderer>
</template>

