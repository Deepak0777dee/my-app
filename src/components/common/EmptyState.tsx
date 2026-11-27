import { ListMusic } from 'lucide-react'
import type { ReactNode } from 'react'

export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return <div className="empty-state"><ListMusic size={26} /><h3>{title}</h3><p>{description}</p>{action}</div>
}
