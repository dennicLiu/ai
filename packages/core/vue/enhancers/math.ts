export type KatexLike = {
  renderToString: (math: string, options?: Record<string, unknown>) => string
}

/**
 * Render LaTeX math within the provided HTML string using KaTeX-compatible renderer.
 * - Supports display blocks: $$...$$ (multiline)
 * - Supports inline math: $...$
 * - Preserves original content on failure
 */
export function renderMath(content: string, katex?: KatexLike): string {
  if (!content) return content

  // Handle display mode $$...$$ (multiline)
  let processed = content.replace(/\$\$(.*?)\$\$/gs, (_, math: string) => {
    if (!katex) return _ as string
    try {
      return `<div class="katex-block">${katex.renderToString(math.trim(), {
        displayMode: true,
        throwOnError: false,
      })}</div>`
    } catch {
      return _ as string
    }
  })

  // Handle inline $...$
  processed = processed.replace(/([^\\])\$(.*?)\$/g, (fullMatch: string, prefix: string, math: string) => {
    if (!katex) return fullMatch
    try {
      return `${prefix}<span class="katex-inline">${katex.renderToString(math.trim(), {
        displayMode: false,
        throwOnError: false,
      })}</span>`
    } catch {
      return fullMatch
    }
  })

  return processed
}