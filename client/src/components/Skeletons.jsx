export function CardSkeleton() {
  return (
    <div className="product-card skeleton-card" aria-hidden="true">
      <div className="skeleton skeleton-art" />
      <div className="card-body">
        <div className="skeleton skeleton-line w-30" />
        <div className="skeleton skeleton-line w-70" />
        <div className="skeleton skeleton-line w-40" />
        <div className="skeleton skeleton-line w-100" />
      </div>
    </div>
  );
}

export function CardSkeletonGrid({ count = 3 }) {
  return (
    <div className="card-grid">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

export function ListSkeleton({ rows = 3 }) {
  return (
    <div className="acc-list">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="acc-row skeleton-row" aria-hidden="true">
          <div className="skeleton skeleton-thumb" />
          <div className="skeleton-lines">
            <div className="skeleton skeleton-line w-50" />
            <div className="skeleton skeleton-line w-80" />
          </div>
          <div className="skeleton skeleton-line w-20" />
        </div>
      ))}
    </div>
  );
}
