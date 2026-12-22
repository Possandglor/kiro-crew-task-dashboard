import { Btn as HostBtn } from '@kirocrew/app-sdk/ui'
import type { ButtonHTMLAttributes, ComponentType } from 'react'

// Task Dashboard's sdk-shim.d.ts types Btn without `danger`; the runtime SDK supports it.
export const Btn = HostBtn as unknown as ComponentType<
  ButtonHTMLAttributes<HTMLButtonElement> & { primary?: boolean; danger?: boolean }
>
