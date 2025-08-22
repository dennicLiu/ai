export type ElementEnhancer = (root: HTMLElement, context?: unknown) => void

const registry: ElementEnhancer[] = []

export function registerMessageEnhancer(enhancer: ElementEnhancer): void {
  registry.push(enhancer)
}

export function applyRegisteredEnhancers(root: HTMLElement, context?: unknown): void {
  for (const enhancer of registry) {
    try {
      enhancer(root, context)
    } catch {
      // ignore enhancer errors to avoid breaking message rendering
    }
  }
}