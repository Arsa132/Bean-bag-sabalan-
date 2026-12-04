import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../api.js';
import { productDescription, productName, useI18n } from '../i18n.jsx';
import { useStore } from '../store.jsx';
import HeroBike3D from '../components/HeroBike3D.jsx';
import ProductArt from '../components/ProductArt.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Newsletter from '../components/Newsletter.jsx';
import { CardSkeletonGrid, ListSkeleton } from '../components/Skeletons.jsx';
import { IconArrow, IconBolt, IconChip, IconShield, IconStar, IconWind } from '../components/icons.jsx';

const STATS = [
  { value: '200+', label: 'home.statModels' },
  { value: '50+', label: 'home.statBrands' },
  { value: '10K+', label: 'home.statRiders' },
  { value: '25+', label: 'home.statCountries' },
];

const CATEGORIES = [
  { name: 'Supersport', art: 'supersport' },
  { name: 'Naked Bikes', art: 'naked' },
  { name: 'Hypersport', art: 'hypersport' },
  { name: 'Sport Tourer', art: 'tourer' },
  { name: 'Adventure', art: 'adventure' },
  { name: 'Street Bikes', art: 'street' },
];

const FEATURES = [
  { icon: IconBolt, key: 'performance' },
  { icon: IconChip, key: 'tech' },
  { icon: IconWind, key: 'aero' },
  { icon: IconShield, key: 'safety' },
];

function SectionHead({ eyebrow, title, accent, action }) {
  return (
    <div className="section-head">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="section-title">
          {title} {accent && <span className="accent">{accent}</span>}
        </h2>
      </div>
      {action}
    </div>
  );
}

export default function Home() {
  const { addToCart } = useStore();
  const { t, lang, money, categoryLabel } = useI18n();
  const [bikes, setBikes] = useState(null);
  const [accessories, setAccessories] = useState(null);

  useEffect(() => {
    let alive = true;
    fetchProducts({ type: 'bike', featured: 'true', limit: 3 })
      .then((rows) => alive && setBikes(rows))
      .catch(() => alive && setBikes([]));
    fetchProducts({ type: 'accessory', limit: 3 })
      .then((rows) => alive && setAccessories(rows))
      .catch(() => alive && setAccessories([]));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <>
      {/* ---------------------------------------------------------------- hero */}
      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="tag-line">{t('home.tag')}</p>
            <h1 className="hero-title">
              {t('home.title1')} <span className="accent">{t('home.title2')}</span>
            </h1>
            <p className="hero-text">{t('home.text')}</p>
            <div className="hero-actions">
              <Link to="/bikes" className="btn btn-primary btn-lg">
                {t('home.explore')}
              </Link>
              <Link to="/accessories" className="btn btn-ghost btn-lg">
                {t('home.collection')} <IconArrow className="icon-dir" width={18} height={18} />
              </Link>
            </div>

            <dl className="stats-row">
              {STATS.map((stat) => (
                <div key={stat.label} className="stat">
                  <dt>{stat.value}</dt>
                  <dd>{t(stat.label)}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero-visual">
            <div className="hero-art hero-art--3d">
              <HeroBike3D />
              <div className="hero-badge">
                <span className="hero-badge-label">{t('home.badgeLabel')}</span>
                <strong>2.8s</strong>
              </div>
            </div>
            <p className="hero-art-caption">{t('home.caption')}</p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ featured */}
      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow={t('home.featuredEyebrow')}
            title={t('home.featuredTitle')}
            accent={t('home.featuredAccent')}
            action={
              <Link to="/bikes" className="link-arrow">
                {t('home.allBikes')} <IconArrow className="icon-dir" width={16} height={16} />
              </Link>
            }
          />
          {bikes === null ? (
            <CardSkeletonGrid count={3} />
          ) : bikes.length === 0 ? (
            <p className="muted">{t('home.noBikes')}</p>
          ) : (
            <div className="card-grid">
              {bikes.map((bike) => (
                <ProductCard key={bike.id} product={bike} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ---------------------------------------------------------- categories */}
      <section className="section section--tight">
        <div className="shell">
          <SectionHead
            eyebrow={t('home.catEyebrow')}
            title={t('home.catTitle')}
            accent={t('home.catAccent')}
          />
          <div className="category-grid">
            {CATEGORIES.map((category) => (
              <Link
                key={category.name}
                to={`/bikes?category=${encodeURIComponent(category.name)}`}
                className="category-tile"
              >
                <div className="category-art">
                  <ProductArt image={category.art} />
                </div>
                <div className="category-text">
                  <h3>{categoryLabel(category.name)}</h3>
                  <p>{t(`cat.${category.name}.blurb`)}</p>
                </div>
                <span className="category-arrow">
                  <IconArrow className="icon-dir" width={18} height={18} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------- why */}
      <section className="section" id="about">
        <div className="shell">
          <SectionHead eyebrow={t('home.whyEyebrow')} title={t('home.whyTitle')} accent={t('home.whyAccent')} />
          <div className="feature-grid">
            {FEATURES.map(({ icon: Icon, key }) => (
              <article key={key} className="feature-card">
                <span className="feature-icon">
                  <Icon width={22} height={22} />
                </span>
                <h3>{t(`feature.${key}.title`)}</h3>
                <p>{t(`feature.${key}.text`)}</p>
              </article>
            ))}
          </div>

          <div className="rush-block">
            <div className="rush-copy">
              <p className="eyebrow">{t('home.rushEyebrow')}</p>
              <h3 className="rush-title">
                {t('home.rushTitle1')}
                <br />
                {t('home.rushTitle2')} <span className="accent">{t('home.rushAccent')}</span>
              </h3>
              <p className="muted">{t('home.rushText')}</p>
              <Link to="/bikes" className="btn btn-primary">
                {t('home.rushBtn')}
              </Link>
            </div>
            <div className="rush-visual">
              <ProductArt image="hypersport" hero />
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- accessories */}
      <section className="section section--tight">
        <div className="shell">
          <SectionHead
            eyebrow={t('home.accEyebrow')}
            title={t('home.accTitle')}
            accent={t('home.accAccent')}
            action={
              <Link to="/accessories" className="link-arrow">
                {t('home.allAcc')} <IconArrow className="icon-dir" width={16} height={16} />
              </Link>
            }
          />
          {accessories === null ? (
            <ListSkeleton rows={3} />
          ) : (
            <ul className="acc-list">
              {accessories.map((item) => (
                <li key={item.id} className="acc-row">
                  <Link
                    to={`/product/${item.id}`}
                    className="acc-thumb"
                    aria-label={`${t('common.view')} ${productName(item, lang)}`}
                  >
                    <ProductArt image={item.image} />
                  </Link>
                  <div className="acc-info">
                    <p className="card-brand">{categoryLabel(item.category)}</p>
                    <h3>
                      <Link to={`/product/${item.id}`}>{productName(item, lang)}</Link>
                    </h3>
                    <p className="muted acc-desc">{productDescription(item, lang)}</p>
                  </div>
                  <div className="acc-buy">
                    <span className="acc-price">{money(item.price)}</span>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => addToCart(item)}>
                      {t('common.addToCart')}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* ---------------------------------------------------------- community */}
      <section className="section" id="community">
        <div className="shell community-grid">
          <div className="community-panel">
            <p className="eyebrow">{t('home.communityEyebrow')}</p>
            <p className="community-count">{t('home.communityCount')}</p>
            <p className="community-label">{t('home.communityLabel')}</p>
            <p className="muted">{t('home.communityText')}</p>
            <a href="#newsletter" className="btn btn-primary">
              {t('home.joinNow')}
            </a>
          </div>

          <figure className="testimonial">
            <div className="stars" aria-label="5/5">
              {Array.from({ length: 5 }).map((_, i) => (
                <IconStar key={i} width={16} height={16} fill="currentColor" />
              ))}
            </div>
            <blockquote>“{t('home.testimonialQuote')}”</blockquote>
            <figcaption>
              <span className="avatar" aria-hidden="true">
                {t('home.testimonialName').charAt(0)}
              </span>
              <span>
                <strong>{t('home.testimonialName')}</strong>
                <small className="muted">{t('home.testimonialRole')}</small>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* --------------------------------------------------------- newsletter */}
      <section className="section section--tight" id="newsletter">
        <div className="shell newsletter-panel">
          <div>
            <p className="eyebrow">{t('home.newsEyebrow')}</p>
            <h2 className="section-title">
              {t('home.newsTitle1')} <span className="accent">{t('home.newsAccent')}</span>
            </h2>
            <p className="muted">{t('home.newsText')}</p>
          </div>
          <Newsletter />
        </div>
      </section>
    </>
  );
}
