import { Link } from 'react-router-dom';

const COLUMNS = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Bikes', to: '/bikes' },
      { label: 'Accessories', to: '/accessories' },
      { label: 'Your cart', to: '/cart' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About RIDEX', to: '/#about' },
      { label: 'Rider Community', to: '/#community' },
      { label: 'Careers', to: '/#community' },
      { label: 'Contact', to: '/#community' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Shipping & Returns', to: '/shipping-returns' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms & Conditions', to: '/terms' },
      { label: 'Checkout help', to: '/shipping-returns' },
    ],
  },
];

const SOCIALS = [
  { label: 'X', to: 'https://example.com/ridex', text: 'X' },
  { label: 'Instagram', to: 'https://example.com/ridex', text: 'IG' },
  { label: 'YouTube', to: 'https://example.com/ridex', text: 'YT' },
  { label: 'Discord', to: 'https://example.com/ridex', text: 'DC' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Link to="/" className="logo">
            RIDE<span className="logo-x">X</span>
          </Link>
          <p className="muted footer-blurb">
            A demonstration storefront for fictional sport motorcycles, parts and rider gear. Built for speed, not for
            your money.
          </p>
          <p className="footer-legal-note">Demo checkout — no payment is ever processed.</p>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title} className="footer-col">
            <h3>{col.title}</h3>
            <ul>
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="footer-col">
          <h3>Follow Us</h3>
          <ul className="social-list">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a href={s.to} target="_blank" rel="noreferrer noopener">
                  <span className="social-mark">{s.text}</span>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="shell footer-bottom">
        <p>
          © {new Date().getFullYear()} RIDEX. A demonstration project. Brands, models and products shown are fictional
          and for demonstration only. Specifications are indicative. Riding is dangerous: always wear protective gear
          and follow local laws.
        </p>
        <p className="footer-links">
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/shipping-returns">Shipping & Returns</Link>
        </p>
      </div>
    </footer>
  );
}
