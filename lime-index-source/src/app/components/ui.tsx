import { motion } from 'motion/react'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { Link } from 'react-router'

import { cx } from '../lib/cx'
import { useLang, type Lang } from '../lib/i18n'

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx('mx-auto w-full max-w-[1240px] px-5 sm:px-8', className)}>{children}</div>
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cx('label flex items-center gap-2.5 text-muted', className)}>
      <span aria-hidden className="size-1.5 shrink-0 bg-lime" />
      {children}
    </p>
  )
}

type Variant = 'lime' | 'outline' | 'ghost' | 'paper'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap text-[13px] font-medium uppercase tracking-[0.12em] transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0'

const variants: Record<Variant, string> = {
  lime: 'bg-lime text-ink hover:bg-paper',
  paper: 'bg-paper text-ink hover:bg-lime',
  outline: 'border border-line2 text-paper hover:border-lime hover:text-lime',
  ghost: 'text-muted hover:text-lime',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4',
  md: 'h-11 px-5',
  lg: 'h-13 px-7',
}

type Shared = { variant?: Variant; size?: Size; className?: string; children: ReactNode }

export function Button({ variant = 'lime', size = 'md', className, children, ...rest }: Shared & ComponentPropsWithoutRef<'button'>) {
  return (
    <button type="button" className={cx(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
    </button>
  )
}

export function ButtonLink({ variant = 'lime', size = 'md', className, children, to, ...rest }: Shared & { to: string } & Omit<ComponentPropsWithoutRef<typeof Link>, 'to'>) {
  return (
    <Link to={to} className={cx(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
    </Link>
  )
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" aria-hidden className={cx('size-4', className)}>
      <path d="M5 19 19 5M9 5h10v10" />
    </svg>
  )
}

export const inputClass =
  'h-12 w-full min-w-0 border border-line2 bg-panel px-4 text-[15px] text-paper placeholder:text-faint transition-colors focus:border-lime focus:outline-none'

export function Field({ label, htmlFor, hint, error, children }: { label: string; htmlFor: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="label mb-2.5 block text-muted">
        {label}
      </label>
      {children}
      {error ? <p className="mt-2 text-[13px] text-lime">{error}</p> : hint ? <p className="mt-2 text-[13px] text-faint">{hint}</p> : null}
    </div>
  )
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHead({ eyebrow, title, action, className }: { eyebrow: string; title: string; action?: ReactNode; className?: string }) {
  return (
    <div className={cx('flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6', className)}>
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="font-display mt-3 text-[40px] text-paper sm:text-[56px]">{title}</h2>
      </div>
      {action}
    </div>
  )
}

export function LangToggle({ className }: { className?: string }) {
  const { lang, setLang, t } = useLang()
  const options: { key: Lang; label: string }[] = [
    { key: 'en', label: 'EN' },
    { key: 'ru', label: 'RU' },
  ]
  return (
    <div className={cx('flex items-center border border-line2', className)} role="group" aria-label={t.a11y.switchLang}>
      {options.map((o) => (
        <button
          key={o.key}
          type="button"
          onClick={() => setLang(o.key)}
          aria-pressed={lang === o.key}
          className={cx('label h-8 w-9 transition-colors', lang === o.key ? 'bg-lime text-ink' : 'text-muted hover:text-paper')}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
