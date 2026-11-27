export function Skeleton() {
  return <div className="grid gap-[9px]" role="status" aria-label="Loading songs">
    {Array.from({ length: 5 }, (_, index) => <div className="h-14 rounded-lg bg-white/[0.05] motion-safe:animate-pulse" key={index} />)}
  </div>
}
