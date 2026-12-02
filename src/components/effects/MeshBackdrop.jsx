/**
 * Soft animated mesh of drifting color blobs. Purely decorative — always sits
 * behind its content and never captures pointer events.
 */
export default function MeshBackdrop({ variant = 'hero', className = '' }) {
  return (
    <div aria-hidden="true" className={`mesh-bg ${className}`}>
      <span className="mesh-blob blob-1" />
      <span className="mesh-blob blob-2" />
      <span className="mesh-blob blob-3" />
      {variant === 'promo' ? <span className="mesh-blob blob-4" /> : null}
    </div>
  );
}
