import type { ComponentProps } from 'react'

export function Input({ className = '', ...props }: ComponentProps<'input'>) {
  return <input className={`w-full min-w-0 rounded-lg border border-white/[0.08] bg-[rgba(20,17,30,0.6)] px-3 py-[10px] text-sm/[1.5] text-[#f7f4f3] transition-all duration-200 placeholder:text-[#a79fa1] focus:border-[#ff9c75] focus:shadow-[0_0_0_3px_#ff9c7528] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ff9c75] motion-reduce:transition-none ${className}`} {...props} />
}
