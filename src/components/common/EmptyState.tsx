import { ListMusic } from 'lucide-react'
import type { ReactNode } from 'react'

export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return <div className="grid justify-items-center gap-[10px] rounded-xl border border-dashed border-white/[0.08] px-[15px] py-10 text-center">
    <ListMusic className="text-[#ff9c75]" size={26} />
    <h3 className="text-[1.15rem] font-[690] text-[#f7f4f3]">{title}</h3>
    <p className="text-sm/[1.5] text-[#c0b9bb]">{description}</p>
    {action && <div className="mt-1.5">{action}</div>}
  </div>
}
