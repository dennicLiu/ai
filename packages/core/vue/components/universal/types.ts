import type { TableSchema } from '../types';

export type BlockType =
  | 'text'
  | 'html'
  | 'list'
  | 'code'
  | 'formula'
  | 'table'
  | 'image'
  | 'divider'
  | 'badge'
  | 'group';

export interface BaseBlock {
  id?: string;
  type: BlockType;
  class?: string;
  style?: Record<string, string | number>;
  attrs?: Record<string, unknown>;
}

export interface TextBlock extends BaseBlock {
  type: 'text';
  text: string | number;
  align?: 'left' | 'center' | 'right' | 'justify';
  wrap?: boolean;
}

export interface HtmlBlock extends BaseBlock {
  type: 'html';
  html: string;
}

export interface ListBlock extends BaseBlock {
  type: 'list';
  ordered?: boolean;
  items: Array<string | number>;
}

export interface CodeBlock extends BaseBlock {
  type: 'code';
  code: string;
  language?: string;
  inline?: boolean;
  wrap?: boolean;
}

export interface FormulaBlock extends BaseBlock {
  type: 'formula';
  tex: string;
  display?: boolean;
}

export interface TableBlock extends BaseBlock {
  type: 'table';
  schema: TableSchema;
  bordered?: boolean;
  striped?: boolean;
  hover?: boolean;
  condensed?: boolean;
  defaultAlign?: 'left' | 'center' | 'right' | 'justify' | 'char';
}

export interface ImageBlock extends BaseBlock {
  type: 'image';
  src: string;
  alt?: string;
  width?: number | string;
  height?: number | string;
  caption?: string;
}

export interface DividerBlock extends BaseBlock {
  type: 'divider';
}

export interface BadgeBlock extends BaseBlock {
  type: 'badge';
  text: string;
  variant?: 'info' | 'success' | 'warning' | 'danger' | 'neutral';
}

export interface GroupBlock extends BaseBlock {
  type: 'group';
  blocks: Block[];
  direction?: 'vertical' | 'horizontal';
  gap?: number | string;
}

export type Block =
  | TextBlock
  | HtmlBlock
  | ListBlock
  | CodeBlock
  | FormulaBlock
  | TableBlock
  | ImageBlock
  | DividerBlock
  | BadgeBlock
  | GroupBlock;

