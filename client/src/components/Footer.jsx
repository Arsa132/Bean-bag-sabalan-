import { Link } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';

const SOCIALS = [
  { label: 'X', text: 'X' },
  { label: 'Instagram', text: 'IG' },
  { label: 'YouTube', text: 'YT' },
  { label: 'Discord', text: 'DC' },
];

export default function Footer() {
  const { t } = useI18n();

  const columns = [
    {
      title: t('footer.quick'),
      links: [
        { label: t('nav.home'), to: '/' },
        { label: t('nav.bikes'), to: '/bikes' },
        { label: t('nav.accessories'), to: '/accessories' },
        { label: t('footer.cart'), to: '/cart' },
      ],
    },
    {
      title: t('footer.company'),
      links: [
        { label: t('footer.about'), to: '/#about' },
        { label: t('footer.community'), to: '/#community' },
        { label: t('footer.careers'), to: '/#community' },
        { label: t('footer.contact'), to: '/#community' },
      ],
    },
    {
      title: t('footer.support'),
      links: [
        { label: t('footer.shipping'), to: '/shipping-returns' },
        { label: t('footer.privacy'), to: '/privacy' },
        { label: t('footer.terms'), to: '/terms' },
        { label: t('footer.checkoutHelp'), to: '/shipping-returns' },
      ],
    },
  ];

  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Link to="/" className="logo" aria-label={t('brand.home')}>
            <span className="logo-first">{t('brand.first')}</span>
            <span className="logo-accent">{t('brand.last')}</span>
          </Link>
          <p className="muted footer-blurb">{t('footer.blurb')}</p>
          <p className="footer-legal-note">{t('footer.demo')}</p>
        </div>

        {columns.map((col) => (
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
          <h3>{t('footer.follow')}</h3>
          <ul className="social-list">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a href="https://example.com/samanboy" target="_blank" rel="noreferrer noopener">
                  <span className="social-mark">{social.text}</span>
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="shell footer-bottom">
        <p>
          {t('footer.copyright', { year: new Date().getFullYear() })} {t('footer.disclaimer')}
        </p>
        <p className="footer-links">
          <Link to="/privacy">{t('footer.privacyShort')}</Link>
          <Link to="/terms">{t('footer.termsShort')}</Link>
          <Link to="/shipping-returns">{t('footer.shipping')}</Link>
        </p>
      </div>
    </footer>
  );
}
