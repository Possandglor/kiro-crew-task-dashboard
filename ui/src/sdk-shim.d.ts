// Kiro Crew provides @kirocrew/app-sdk at runtime (vite keeps it external), and it is not installed here.
// These declarations cover only the parts this app uses, so `npm run typecheck` can check the app's own code.
declare module '@kirocrew/app-sdk' {
  import type { ComponentType } from 'react'
  export interface AppApi {
    get<T = unknown>(path: string): Promise<T>
    post<T = unknown>(path: string, body?: unknown): Promise<T>
    put<T = unknown>(path: string, body?: unknown): Promise<T>
    patch<T = unknown>(path: string, body?: unknown): Promise<T>
    del<T = unknown>(path: string): Promise<T>
  }
  export function useAppApi(): AppApi
  export function useNavigate(): (path: string) => void
  export function useNotify(): (message: string, opts?: { type?: 'success' | 'error' | 'info' }) => void
  export function useAppInfo(): { name: string; active?: boolean; enabled?: boolean }
  export function useNavBadge(): (count: number) => void
  export const ChatEmbed: ComponentType<{
    slotKey: string; frameless?: boolean; startAtBottom?: boolean
    onFileOpen?: (path: string, opts?: { line?: number; endLine?: number }) => void
  }>
}

declare module '@kirocrew/app-sdk/ui' {
  import type { ButtonHTMLAttributes, ComponentType } from 'react'
  export const Btn: ComponentType<ButtonHTMLAttributes<HTMLButtonElement> & { primary?: boolean }>
  export const EmptyState: ComponentType<{ title: string }>
  export const MarkdownRenderer: ComponentType<{ content: string }>
}
