export function enhanceTablesWithin(rootEl: HTMLElement): void {
  if (!rootEl) return
  const tables = rootEl.querySelectorAll('table')
  tables.forEach(table => {
    table.classList.add('chat-table')
    const parent = table.parentElement
    if (!parent) return
    const tag = parent.tagName
    if (tag === 'PRE' || tag === 'CODE') {
      const grand = parent.parentElement
      if (!grand) return
      const clone = table.cloneNode(true)
      grand.replaceChild(clone, parent)
    }
  })
}