export type TextContent = string | number | null | undefined;

export type CellAlign = 'left' | 'center' | 'right' | 'justify' | 'char';

export interface NumberFormatConfig {
  type?: 'number' | 'percent' | 'currency';
  locale?: string;
  options?: Intl.NumberFormatOptions;
}

export interface TableCell {
  key?: string;
  text?: TextContent;
  html?: string;
  listItems?: Array<string | number>;
  colspan?: number;
  rowspan?: number;
  align?: CellAlign;
  isHeader?: boolean;
  scope?: 'col' | 'row' | 'colgroup' | 'rowgroup';
  class?: string;
  style?: Record<string, string | number>;
  wrap?: boolean;
  slotKey?: string;
  format?: NumberFormatConfig;
}

export type TableRow = TableCell[];

export interface TableSchema {
  caption?: string;
  thead?: TableRow[];
  tbody: TableRow[];
  tfoot?: TableRow[];
  tableAttrs?: {
    border?: number | string;
    class?: string;
    style?: Record<string, string | number>;
    'data-testid'?: string;
  };
}

