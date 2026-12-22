// Task Dashboard's sdk-shim.d.ts has no lucide-react and no Modal declarations; they are added here
// so ui/src/sdk-shim.d.ts stays untouched. Btn `danger` is typed in ./sdk.ts.
declare module 'lucide-react' {
  import type { ComponentType, SVGProps } from 'react'
  export type LucideIcon = ComponentType<
    SVGProps<SVGSVGElement> & { size?: number | string; strokeWidth?: number | string }
  >
  export const AlertCircle: LucideIcon
  export const ArrowRight: LucideIcon
  export const Ban: LucideIcon
  export const Brain: LucideIcon
  export const Check: LucideIcon
  export const CheckCircle2: LucideIcon
  export const ChevronRight: LucideIcon
  export const Clock: LucideIcon
  export const Copy: LucideIcon
  export const ExternalLink: LucideIcon
  export const Eye: LucideIcon
  export const FolderOpen: LucideIcon
  export const Layers: LucideIcon
  export const Loader2: LucideIcon
  export const MessageSquare: LucideIcon
  export const Pencil: LucideIcon
  export const Play: LucideIcon
  export const Plus: LucideIcon
  export const RotateCcw: LucideIcon
  export const Search: LucideIcon
  export const Sliders: LucideIcon
  export const Sparkles: LucideIcon
  export const Square: LucideIcon
  export const Terminal: LucideIcon
  export const Trash2: LucideIcon
  export const Workflow: LucideIcon
  export const X: LucideIcon
}

declare module '@kirocrew/app-sdk/ui' {
  import type { ComponentType, ReactNode } from 'react'
  export const Modal: ComponentType<{
    open: boolean
    onClose: () => void
    title: ReactNode
    ariaLabel?: string
    footer?: ReactNode
    headerActions?: ReactNode
    maxWidth?: number
    height?: string
    children?: ReactNode
  }>
}
