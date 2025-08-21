<script setup lang="ts">
import { computed } from 'vue';
import type {
  TableSchema,
  CellAlign,
  NumberFormatConfig,
  TableCell,
  TextContent,
} from './types';

const props = defineProps<{
  schema: TableSchema;
  bordered?: boolean;
  striped?: boolean;
  hover?: boolean;
  condensed?: boolean;
  defaultAlign?: CellAlign;
}>();

const tableClass = computed(() => [
  'complex-table',
  props.bordered ? 'complex-table--bordered' : null,
  props.striped ? 'complex-table--striped' : null,
  props.hover ? 'complex-table--hover' : null,
  props.condensed ? 'complex-table--condensed' : null,
  props.schema.tableAttrs?.class || null,
]);

function formatText(content: TextContent, format?: NumberFormatConfig): string {
  if (content == null) return '';
  if (!format) return String(content);
  const locale = format.locale || undefined;
  const options = format.options || {};
  try {
    if (format.type === 'percent') {
      return new Intl.NumberFormat(locale, { style: 'percent', ...options }).format(
        Number(content),
      );
    }
    if (format.type === 'currency') {
      return new Intl.NumberFormat(locale, { style: 'currency', ...options }).format(
        Number(content),
      );
    }
    return new Intl.NumberFormat(locale, options).format(Number(content));
  } catch (_) {
    return String(content);
  }
}

function cellKey(cell: TableCell, rowIndex: number, colIndex: number): string {
  return cell.key || `${rowIndex}-${colIndex}`;
}

function cellAlign(cell: TableCell, fallback: CellAlign | undefined): CellAlign | undefined {
  return cell.align || fallback;
}
</script>

<template>
  <div class="complex-table__wrapper">
    <table
      :border="schema.tableAttrs?.border ?? (bordered ? 1 : 0)"
      :class="tableClass"
      :style="schema.tableAttrs?.style"
      :data-testid="schema.tableAttrs?.['data-testid']"
      v-bind="$attrs"
    >
      <caption v-if="schema.caption">{{ schema.caption }}</caption>

      <thead v-if="schema.thead && schema.thead.length">
        <tr v-for="(row, rIdx) in schema.thead" :key="`h-${rIdx}`">
          <th
            v-for="(cell, cIdx) in row"
            :key="cellKey(cell, rIdx, cIdx)"
            :colspan="cell.colspan || 1"
            :rowspan="cell.rowspan || 1"
            :scope="cell.scope || 'col'"
            :class="cell.class"
            :style="{ textAlign: cellAlign(cell, defaultAlign || 'center'), whiteSpace: cell.wrap ? 'pre-line' : undefined, ...(cell.style || {}) }"
          >
            <slot v-if="cell.slotKey" :name="cell.slotKey" :cell="cell" :row-index="rIdx" :col-index="cIdx" />
            <template v-else>
              <template v-if="cell.listItems && cell.listItems.length">
                <ul>
                  <li v-for="(item, i) in cell.listItems" :key="i">{{ item }}</li>
                </ul>
              </template>
              <template v-else-if="cell.html">
                <span v-html="cell.html" />
              </template>
              <template v-else>
                {{ formatText(cell.text, cell.format) }}
              </template>
            </template>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(row, rIdx) in schema.tbody" :key="`b-${rIdx}`">
          <component
            v-for="(cell, cIdx) in row"
            :key="cellKey(cell, rIdx, cIdx)"
            :is="cell.isHeader ? 'th' : 'td'"
            :colspan="cell.colspan || 1"
            :rowspan="cell.rowspan || 1"
            :scope="cell.isHeader ? (cell.scope || 'row') : undefined"
            :class="cell.class"
            :style="{ textAlign: cellAlign(cell, defaultAlign || 'center'), whiteSpace: cell.wrap ? 'pre-line' : undefined, ...(cell.style || {}) }"
          >
            <slot v-if="cell.slotKey" :name="cell.slotKey" :cell="cell" :row-index="rIdx" :col-index="cIdx" />
            <template v-else>
              <template v-if="cell.listItems && cell.listItems.length">
                <ul>
                  <li v-for="(item, i) in cell.listItems" :key="i">{{ item }}</li>
                </ul>
              </template>
              <template v-else-if="cell.html">
                <span v-html="cell.html" />
              </template>
              <template v-else>
                {{ formatText(cell.text, cell.format) }}
              </template>
            </template>
          </component>
        </tr>
      </tbody>

      <tfoot v-if="schema.tfoot && schema.tfoot.length">
        <tr v-for="(row, rIdx) in schema.tfoot" :key="`f-${rIdx}`">
          <td
            v-for="(cell, cIdx) in row"
            :key="cellKey(cell, rIdx, cIdx)"
            :colspan="cell.colspan || 1"
            :rowspan="cell.rowspan || 1"
            :class="cell.class"
            :style="{ textAlign: cellAlign(cell, defaultAlign || 'center'), whiteSpace: cell.wrap ? 'pre-line' : undefined, ...(cell.style || {}) }"
          >
            <slot v-if="cell.slotKey" :name="cell.slotKey" :cell="cell" :row-index="rIdx" :col-index="cIdx" />
            <template v-else>
              <template v-if="cell.listItems && cell.listItems.length">
                <ul>
                  <li v-for="(item, i) in cell.listItems" :key="i">{{ item }}</li>
                </ul>
              </template>
              <template v-else-if="cell.html">
                <span v-html="cell.html" />
              </template>
              <template v-else>
                {{ formatText(cell.text, cell.format) }}
              </template>
            </template>
          </td>
        </tr>
      </tfoot>
    </table>
  </div>
  
</template>

<style scoped>
.complex-table__wrapper {
  width: 100%;
  overflow-x: auto;
}

table.complex-table {
  border-collapse: collapse;
  width: 100%;
  text-align: center;
}

table.complex-table :where(th, td) {
  padding: 8px 12px;
  vertical-align: middle;
}

table.complex-table--bordered :where(th, td) {
  border: 1px solid #dcdcdc;
}

table.complex-table--striped tbody tr:nth-child(odd) {
  background: #fafafa;
}

table.complex-table--hover tbody tr:hover {
  background: #f5f5f5;
}

table.complex-table--condensed :where(th, td) {
  padding: 4px 8px;
}

caption {
  caption-side: top;
  font-weight: 600;
  margin-bottom: 6px;
}
</style>

