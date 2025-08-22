export type HLJSApi = {
  highlightElement: (el: HTMLElement) => void
}

export type HeaderLabels = {
  copyLabel?: string
  copiedLabel?: string
}

export function getLanguageNameFromEl(codeEl: HTMLElement): string {
  const byAttr = codeEl.getAttribute('data-language')
  if (byAttr) return byAttr
  const cls = Array.from(codeEl.classList).find(c => c.startsWith('language-') || c.startsWith('lang-'))
  if (cls) return cls.replace(/^language-/, '').replace(/^lang-/, '')
  return 'text'
}

export function wrapPreWithHeader(preEl: HTMLElement, codeEl: HTMLElement, labels: HeaderLabels = {}): void {
  if (preEl.dataset.enhanced === '1') return
  const wrapper = document.createElement('div')
  wrapper.className = 'code-box'

  const header = document.createElement('div')
  header.className = 'code-header'

  const lang = document.createElement('span')
  lang.className = 'code-lang'
  lang.textContent = getLanguageNameFromEl(codeEl).toUpperCase()

  const btn = document.createElement('button')
  btn.type = 'button'
  btn.className = 'code-copy'
  const copyLabel = labels.copyLabel ?? '复制'
  const copiedLabel = labels.copiedLabel ?? '已复制'
  btn.textContent = copyLabel
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(codeEl.textContent || '')
      const old = btn.textContent
      btn.textContent = copiedLabel
      setTimeout(() => (btn.textContent = old || copyLabel), 1200)
    } catch {
      // ignore
    }
  })

  header.appendChild(lang)
  header.appendChild(btn)

  const parent = preEl.parentNode
  if (!parent) return
  parent.insertBefore(wrapper, preEl)
  wrapper.appendChild(header)
  wrapper.appendChild(preEl)

  preEl.dataset.enhanced = '1'
}

export function enhanceCodeBlocksWithin(rootEl: HTMLElement, hljs?: HLJSApi, labels?: HeaderLabels): void {
  if (!rootEl) return
  const blocks = rootEl.querySelectorAll('pre code')
  blocks.forEach(code => {
    const codeEl = code as HTMLElement
    const preEl = codeEl.parentElement as HTMLElement
    if (hljs) {
      try {
        hljs.highlightElement(codeEl)
      } catch {
        // ignore
      }
    }
    wrapPreWithHeader(preEl, codeEl, labels)
  })
}