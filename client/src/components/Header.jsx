import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useStore } from '../store.jsx';
import { IconCart, IconClose, IconMenu } from './icons.jsx';
import TestRideDialog from './TestRideDialog.jsx';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/bikes', label: 'Bikes' },
  { to: '/accessories', label: 'Accessories' },
  { to: '/accessories', label: 'Gear', highlight: false },
  { to: '/#community', label: 'Community' },
  { to: '/#about', label: 'About' },
];

export default function Header() {
  const { count, openDrawer } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [testRideOpen, setTestRideOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const isActive = (link) => {
    if (link.highlight === false) return false;
    if (link.to.includes('#')) return location.pathname === '/' && location.hash === link.to.slice(1);
    if (link.to === '/') return location.pathname === '/' && !location.hash;
    return location.pathname === link.to;
  };

  return (
    <>
      <header className="site-header">
        <div className="shell header-inner">
          <Link to="/" className="logo" aria-label="RIDEX home">
            RIDE<span className="logo-x">X</span>
          </Link>

          <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main">
            {LINKS.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                className={`nav-link${isActive(link) ? ' is-active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            <button type="button" className="btn btn-primary btn-sm nav-cta" onClick={() => setTestRideOpen(true)}>
              Book a test ride
            </button>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={openDrawer}
              aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`}
            >
              <IconCart />
              {count > 0 && <span className="cart-badge">{count}</span>}
            </button>
            <button type="button" className="btn btn-primary btn-sm header-cta" onClick={() => setTestRideOpen(true)}>
              Book a test ride
            </button>
            <button
              type="button"
              className="icon-btn menu-toggle"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <IconClose /> : <IconMenu />}
            </button>
          </div>
        </div>
      </header>

      <TestRideDialog open={testRideOpen} onClose={() => setTestRideOpen(false)} />
    </>
  );
}
