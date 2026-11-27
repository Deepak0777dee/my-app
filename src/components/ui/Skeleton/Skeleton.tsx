export function Skeleton() {
  return <div className="skeleton-list" role="status" aria-label="Loading songs">
    {Array.from({ length: 5 }, (_, index) => <div className="skeleton" key={index} />)}
  </div>
}
