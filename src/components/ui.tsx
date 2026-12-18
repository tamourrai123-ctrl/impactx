import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export const ease = [0.22, 1, 0.36, 1] as const

type Variant = 'red' | 'white' | 'outline' | 'black' | 'outlineDark'
const styles: Record<Variant, string> = {
  red: 'border-red bg-red text-paper',
  white: 'border-paper bg-paper text-ink',
  outline: 'border-paper/50 text-paper hover:bg-paper hover:text-ink',
  black: 'border-ink bg-ink text-paper',
  outlineDark: 'border-ink text-ink hover:bg-ink hover:text-paper',
}

/** Pill button rendered as a router link. */
export function Button({ to, children, variant = 'red', arrow = false, className = '' }: { to: string; children: ReactNode; variant?: Variant; arrow?: boolean; className?: string }) {
  return (
    <Link to={to} className={`inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full border-2 px-8 text-base font-bold transition-transform duration-300 hover:-translate-y-0.5 max-sm:w-full ${styles[variant]} ${className}`}>
      {children}{arrow && <ArrowRight aria-hidden className="size-5" />}
    </Link>
  )
}
