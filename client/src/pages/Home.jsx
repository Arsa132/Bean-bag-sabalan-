import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts, money } from '../api.js';
import { useStore } from '../store.jsx';
import ProductArt from '../components/ProductArt.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Newsletter from '../components/Newsletter.jsx';
import { CardSkeletonGrid, ListSkeleton } from '../components/Skeletons.jsx';
import { IconArrow, IconBolt, IconChip, IconShield, IconStar, IconWind } from '../components/icons.jsx';

const STATS = [
  { value: '200+', label: 'Bike Models' },
  { value: '50+', label: 'Top Brands' },
  { value: '10K+', label: 'Happy Riders' },
  { value: '25+', label: 'Countries' },
];

const CATEGORIES = [
  { name: 'Supersport', blurb: 'Track-bred, road-legal', art: 'supersport' },
  { name: 'Naked Bikes', blurb: 'Stripped back and raw', art: 'naked' },
  { name: 'Hypersport', blurb: 'Beyond 200 horsepower', art: 'hypersport' },
  { name: 'Sport Tourer', blurb: 'Distance without compromise', art: 'tourer' },
  { name: 'Adventure', blurb: 'Where the tarmac ends', art: 'adventure' },
  { name: 'Street Bikes', blurb: 'Everyday aggression', art: 'street' },
];

const FEATURES = [
  {
    icon: IconBolt,
    title: 'High Performance',
    text: 'Engines built to chase the redline, with power delivery you can feel in your chest from the first throttle turn.',
  },
  {
    icon: IconChip,
    title: 'Advanced Technology',
    text: 'Six-axis IMUs, cornering ABS, launch control and quick shifters keep the electronics working while you focus on the road.',
  },
  {
    icon: IconWind,
    title: 'Aerodynamic Design',
    text: 'Winglets, a tucked riding position and a wind-tunnel-honed fairing slice through air instead of fighting it.',
  },
  {
    icon: IconShield,
    title: 'Premium Safety',
    text: 'Radial brakes, traction control and multi-level engine maps mean the fastest way is also the safest way.',
  },
];

const TESTIMONIAL = {
  quote:
    'I have ridden everything this store lists and the VX-R1 is the one that still makes me take the long way home. The front end talks to you, the electronics stay quiet, and the thing just keeps pulling.',
  name: 'Mara Okonkwo',
  role: 'Supersport class rider, fictional',
};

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
            <p className="tag-line">Power. Control. Freedom.</p>
            <h1 className="hero-title">
              Built for <span className="accent">Speed</span>
            </h1>
            <p className="hero-text">
              Premium sport motorcycles and rider equipment for people who measure a weekend in corners, not kilometres.
              Fictional machines, real adrenaline.
            </p>
            <div className="hero-actions">
              <Link to="/bikes" className="btn btn-primary btn-lg">
                Explore bikes
              </Link>
              <Link to="/accessories" className="btn btn-ghost btn-lg">
                View collection <IconArrow width={18} height={18} />
              </Link>
            </div>

            <dl className="stats-row">
              {STATS.map((s) => (
                <div key={s.label} className="stat">
                  <dt>{s.value}</dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero-visual">
            <div className="hero-art">
              <ProductArt image="supersport" hero />
              <div className="hero-badge">
                <span className="hero-badge-label">0–100 km/h</span>
                <strong>2.8s</strong>
              </div>
            </div>
            <p className="hero-art-caption">VORTEX VX-R1 · 214 hp · 999 cc</p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ featured */}
      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="The 2026 line-up"
            title="Featured"
            accent="Bikes"
            action={
              <Link to="/bikes" className="link-arrow">
                All bikes <IconArrow width={16} height={16} />
              </Link>
            }
          />
          {bikes === null ? (
            <CardSkeletonGrid count={3} />
          ) : bikes.length === 0 ? (
            <p className="muted">No bikes available right now.</p>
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
          <SectionHead eyebrow="Find your discipline" title="Bike" accent="Categories" />
          <div className="category-grid">
            {CATEGORIES.map((cat) => (
              <Link key={cat.name} to={`/bikes?category=${encodeURIComponent(cat.name)}`} className="category-tile">
                <div className="category-art">
                  <ProductArt image={cat.art} />
                </div>
                <div className="category-text">
                  <h3>{cat.name}</h3>
                  <p>{cat.blurb}</p>
                </div>
                <span className="category-arrow">
                  <IconArrow width={18} height={18} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------- why */}
      <section className="section" id="about">
        <div className="shell">
          <SectionHead eyebrow="Why sport bikes" title="Engineered for the" accent="Rush" />
          <div className="feature-grid">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <article key={title} className="feature-card">
                <span className="feature-icon">
                  <Icon width={22} height={22} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>

          <div className="rush-block">
            <div className="rush-copy">
              <p className="eyebrow">The feeling</p>
              <h3 className="rush-title">
                Feel the rush,
                <br />
                live the <span className="accent">speed</span>
              </h3>
              <p className="muted">
                Nothing else in the world compresses a corner like a sport bike. The noise, the lean, the way the road
                narrows to a single line — that is what we sell. The hardware is just the invitation.
              </p>
              <Link to="/bikes" className="btn btn-primary">
                Take the first ride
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
            eyebrow="Upgrade the machine"
            title="Top"
            accent="Accessories"
            action={
              <Link to="/accessories" className="link-arrow">
                All accessories <IconArrow width={16} height={16} />
              </Link>
            }
          />
          {accessories === null ? (
            <ListSkeleton rows={3} />
          ) : (
            <ul className="acc-list">
              {accessories.map((item) => (
                <li key={item.id} className="acc-row">
                  <Link to={`/product/${item.id}`} className="acc-thumb" aria-label={`View ${item.name}`}>
                    <ProductArt image={item.image} />
                  </Link>
                  <div className="acc-info">
                    <p className="card-brand">{item.category}</p>
                    <h3>
                      <Link to={`/product/${item.id}`}>{item.name}</Link>
                    </h3>
                    <p className="muted acc-desc">{item.description}</p>
                  </div>
                  <div className="acc-buy">
                    <span className="acc-price">{money(item.price)}</span>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => addToCart(item)}>
                      Add to cart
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
            <p className="eyebrow">Rider community</p>
            <p className="community-count">
              15K<span className="accent">+</span>
            </p>
            <p className="community-label">riders in the RIDEX community</p>
            <p className="muted">
              Ride-outs, track days, tyre talk and the occasional argument about which colour is fastest. Join the
              grid — it is a demo, so nobody will actually call you at 6am.
            </p>
            <a href="#newsletter" className="btn btn-primary">
              Join now
            </a>
          </div>

          <figure className="testimonial">
            <div className="stars" aria-label="Rated 5 out of 5">
              {Array.from({ length: 5 }).map((_, i) => (
                <IconStar key={i} width={16} height={16} fill="currentColor" />
              ))}
            </div>
            <blockquote>“{TESTIMONIAL.quote}”</blockquote>
            <figcaption>
              <span className="avatar" aria-hidden="true">
                {TESTIMONIAL.name.charAt(0)}
              </span>
              <span>
                <strong>{TESTIMONIAL.name}</strong>
                <small className="muted">{TESTIMONIAL.role}</small>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* --------------------------------------------------------- newsletter */}
      <section className="section section--tight" id="newsletter">
        <div className="shell newsletter-panel">
          <div>
            <p className="eyebrow">Stay on the grid</p>
            <h2 className="section-title">
              Get the drop on new <span className="accent">machines</span>
            </h2>
            <p className="muted">One email a month. New models, rider stories, zero noise.</p>
          </div>
          <Newsletter />
        </div>
      </section>
    </>
  );
}
