import katex from 'katex'

export function renderMath(content: string): string {
  // 处理行间公式 $$...$$
  let processed = content.replace(/\$\$(.*?)\$\$/gs, (_: string, math: string) => {
    try {
      return `<div class="katex-block">${katex.renderToString(math.trim(), { 
        displayMode: true,
        throwOnError: false
      })}</div>`
    } catch (e) {
      console.error('KaTeX render error:', e)
      return math
    }
  })
  
  // 处理行内公式 $...$
  processed = processed.replace(/([^\\])\$(.*?)\$/g, (_: string, prefix: string, math: string) => {
    try {
      return `${prefix}<span class="katex-inline">${katex.renderToString(math.trim(), { 
        displayMode: false,
        throwOnError: false
      })}</span>`
    } catch (e) {
      console.error('KaTeX render error:', e)
      return _ // 返回原始匹配
    }
  })
  
  return processed
}