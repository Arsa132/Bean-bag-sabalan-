import { useEffect, useState } from 'react';
import { ChevronDown, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useCart } from '../context/CartContext';

const navItems = [
  { label: 'Home', href: '#home', active: true },
  {
    label: 'Shop',
    href: '#categories',
    items: [
      { label: 'Skincare', href: '#categories' },
      { label: 'Makeup', href: '#categories' },
      { label: 'Haircare', href: '#categories' },
      { label: 'Bodycare', href: '#categories' },
      { label: 'Sun Care', href: '#categories' },
      { label: 'Gift Sets', href: '#categories' },
    ],
  },
  {
    label: 'Collections',
    href: '#collections',
    items: [
      { label: 'Bestsellers', href: '#best-sellers' },
      { label: 'New Arrivals', href: '#best-sellers' },
      { label: 'The Ritual Set', href: '#best-sellers' },
      { label: 'Gifting', href: '#collections' },
    ],
  },
  { label: 'About Us', href: '#about' },
  { label: 'Blog', href: '#' },
  { label: 'Contact', href: '#contact' },
];

const linkBase =
  'relative text-[11px] font-medium uppercase tracking-[0.2em] text-plum/75 transition duration-200 hover:text-plum';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cream/95 shadow-soft backdrop-blur-md' : 'bg-cream'
      }`}
    >
      <div className="mx-auto flex max-w-shell items-center justify-between gap-3 px-4 py-3 sm:px-8 sm:py-4 lg:px-10">
        <a
          href="#home"
          onClick={closeMenu}
          className="shrink-0 rounded-lg"
          aria-label="Velvetique Beauty — home"
        >
          <BrandLogo />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-9">
            {navItems.map((item) =>
              item.items ? (
                <li key={item.label} className="group relative">
                  <a
                    href={item.href}
                    className={`${linkBase} flex items-center gap-1`}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown
                      className="h-3 w-3 transition duration-200 group-hover:rotate-180"
                      aria-hidden="true"
                    />
                  </a>
                  <div className="invisible absolute left-1/2 top-full z-10 w-52 -translate-x-1/2 pt-4 opacity-0 transition duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <ul className="rounded-xl border border-blush-deep/60 bg-white p-2 shadow-lift">
                      {item.items.map((sub) => (
                        <li key={sub.label}>
                          <a
                            href={sub.href}
                            className="block rounded-lg px-3 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-plum/75 transition duration-200 hover:bg-blush hover:text-plum"
                          >
                            {sub.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.label}>
                  <a
                    href={item.href}
                    aria-current={item.active ? 'page' : undefined}
                    className={`${linkBase} inline-block pb-1 ${
                      item.active
                        ? 'text-plum after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:w-full after:bg-brand after:content-[""]'
                        : ''
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-1.5">
          <button
            type="button"
            aria-label="Search products"
            className="grid h-10 w-10 place-items-center rounded-full text-plum transition duration-200 hover:bg-blush hover:text-brand"
          >
            <Search className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Your account"
            className="hidden h-10 w-10 place-items-center rounded-full text-plum transition duration-200 hover:bg-blush hover:text-brand sm:grid"
          >
            <User className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={`Shopping bag, ${count} ${count === 1 ? 'item' : 'items'}`}
            className="relative grid h-10 w-10 place-items-center rounded-full text-plum transition duration-200 hover:bg-blush hover:text-brand"
          >
            <ShoppingBag className="h-[18px] w-[18px]" aria-hidden="true" />
            <span
              key={count}
              aria-hidden="true"
              className={`absolute right-1 top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-brand px-1 text-[10px] font-semibold leading-none text-white ${
                count > 0 ? 'animate-badge-pop' : ''
              }`}
            >
              {count}
            </span>
          </button>
          <span className="sr-only" role="status">
            {count === 0 ? 'Your bag is empty' : `${count} ${count === 1 ? 'item' : 'items'} in your bag`}
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="grid h-10 w-10 place-items-center rounded-full text-plum transition duration-200 hover:bg-blush hover:text-brand lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-blush-deep/70 bg-cream transition-[max-height] duration-300 ease-out lg:hidden ${
          menuOpen ? 'max-h-[70vh] overflow-y-auto border-t' : 'max-h-0'
        }`}
      >
        <nav aria-label="Mobile" className="px-4 pb-6 pt-2 sm:px-8">
          <ul className="space-y-0.5">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className="flex items-center justify-between rounded-lg px-3 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-plum transition hover:bg-blush"
                >
                  {item.label}
                  {item.items ? (
                    <ChevronDown className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  ) : null}
                </a>
                {item.items ? (
                  <ul className="mb-1 ml-4 space-y-0.5 border-l border-blush-deep pl-3">
                    {item.items.map((sub) => (
                      <li key={sub.label}>
                        <a
                          href={sub.href}
                          onClick={closeMenu}
                          className="block rounded px-2 py-2 text-[11px] tracking-wide text-muted transition hover:text-brand"
                        >
                          {sub.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
