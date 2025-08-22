export function getLanguageName(codeEl: HTMLElement): string {
  const byAttr = codeEl.getAttribute('data-language')
  if (byAttr) return byAttr
  const cls = Array.from(codeEl.classList).find(c => c.startsWith('language-') || c.startsWith('lang-'))
  if (cls) return cls.replace(/^language-/, '').replace(/^lang-/, '')
  return 'text'
}

export function wrapWithHeader(preEl: HTMLElement, codeEl: HTMLElement) {
  if ((preEl as any).dataset.enhanced === '1') return
  const wrapper = document.createElement('div')
  wrapper.className = 'code-box'

  const header = document.createElement('div')
  header.className = 'code-header'

  const lang = document.createElement('span')
  lang.className = 'code-lang'
  lang.textContent = getLanguageName(codeEl).toUpperCase()

  const btn = document.createElement('button')
  btn.type = 'button'
  btn.className = 'code-copy'
  btn.textContent = '复制'
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(codeEl.textContent || '')
      const old = btn.textContent
      btn.textContent = '已复制'
      setTimeout(() => (btn.textContent = old || '复制'), 1200)
    } catch {}
  })

  header.appendChild(lang)
  header.appendChild(btn)

  const parent = preEl.parentNode
  if (!parent) return
  parent.insertBefore(wrapper, preEl)
  wrapper.appendChild(header)
  wrapper.appendChild(preEl)

  ;(preEl as any).dataset.enhanced = '1'
}