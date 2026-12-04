import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page">
      <div className="shell empty-state">
        <p className="eyebrow">404</p>
        <h1 className="page-title">
          Off the <span className="accent">track</span>
        </h1>
        <p className="muted">That page does not exist. Let&apos;s get you back on the road.</p>
        <div className="empty-actions">
          <Link to="/" className="btn btn-primary">
            Back home
          </Link>
          <Link to="/bikes" className="btn btn-ghost">
            Browse bikes
          </Link>
        </div>
      </div>
    </div>
  );
}
