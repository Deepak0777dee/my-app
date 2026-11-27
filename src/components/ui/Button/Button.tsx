import type { ComponentProps } from 'react'

const variants = {
  plain: '',
  primary: 'min-h-10 px-5 bg-[#ff9c75] text-white shadow-[0_4px_15px_#e843934d] enabled:hover:-translate-y-px enabled:hover:bg-[#ffba9f] enabled:hover:shadow-[0_6px_20px_#e8439366]',
  secondary: 'min-h-10 px-5 border border-white/[0.08] bg-[#19191c] text-[#f7f4f3] backdrop-blur-[20px] enabled:hover:border-white/[0.14] enabled:hover:bg-[#232327]',
  danger: 'min-h-10 px-5 bg-[#dc2626] text-white enabled:hover:bg-[#ef4444]',
  icon: 'size-9 flex-none rounded-lg! text-[#c0b9bb] enabled:hover:bg-white/[0.06] enabled:hover:text-[#f7f4f3]',
}

type ButtonProps = ComponentProps<'button'> & { variant?: keyof typeof variants }

export function Button({ variant = 'plain', className = '', type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={`inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm/[1.5] font-semibold transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ff9c75] disabled:cursor-default disabled:opacity-40 motion-reduce:transition-none ${variants[variant]} ${className}`} {...props} />
}
