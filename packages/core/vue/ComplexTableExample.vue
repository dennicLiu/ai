<script setup lang="ts">
import ComplexTable from './components/ComplexTable.vue';

const schema = {
  caption: '全球主要城市气候与人口数据（2023）',
  thead: [
    [
      { text: '城市', rowspan: 2, isHeader: true, scope: 'col' },
      { text: '气候特征', colspan: 3, isHeader: true, scope: 'colgroup' },
      { text: '人口（百万）', rowspan: 2, isHeader: true, scope: 'col' },
      { text: '备注', rowspan: 2, isHeader: true, scope: 'col' },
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
      { text: 15.4, format: { type: 'number', options: { maximumFractionDigits: 1 } } },
      { text: 1500, format: { type: 'number' } },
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
    [
      { text: '莫斯科' },
      { text: 6.5 },
      { text: 750 },
      { text: 38.2 },
      { text: 12.5 },
      { slotKey: 'climateTag', text: '大陆性气候' },
    ],
  ],
  tfoot: [
    [
      {
        colspan: 6,
        align: 'left',
        html: '<strong>注：</strong><ul><li>极端高温数据为历史记录最高值</li><li>人口数据为都市圈估算值</li><li>气候分类依据柯本气候分类法</li></ul>',
      },
    ],
  ],
  tableAttrs: {
    border: 1,
  },
};
</script>

<template>
  <ComplexTable :schema="schema" bordered default-align="center">
    <template #climateTag="{ cell }">
      <span style="display: inline-block; padding: 2px 6px; border-radius: 12px; background:#eef6ff; color:#1976d2; font-size: 12px;">{{ cell.text }}</span>
    </template>
  </ComplexTable>
</template>

