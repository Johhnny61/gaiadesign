import type { GhostButtonProps } from '../types'
import { LUXURY_EASE_CSS } from '../motion/easing'

export function GhostButton({
  children,
  onClick,
  type = 'button',
  className = '',
  disabled = false,
}: GhostButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={[
        'inline-flex items-center justify-center border border-gaia-white/80 px-8 py-3',
        'font-sans text-xs font-medium uppercase tracking-[0.25em] text-gaia-white',
        'transition-all duration-500 hover:bg-gaia-white hover:text-gaia-black',
        'disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-gaia-white',
        className,
      ].join(' ')}
      style={{ transitionTimingFunction: LUXURY_EASE_CSS }}
    >
      {children}
    </button>
  )
}
