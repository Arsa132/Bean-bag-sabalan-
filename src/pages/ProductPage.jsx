import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, ChevronLeft, Heart, RotateCcw, ShieldCheck, Truck } from 'lucide-react';
import { getProduct, getSimilar } from '../data/products';
import { useCart } from '../context/CartContext';
import { useCompliance } from '../context/ComplianceContext';
import { useToast } from '../context/ToastContext';
import { useWishlist } from '../context/WishlistContext';
import { useLocale } from '../i18n/LocaleContext';
import { QuantityStepper, StarRating } from '../components/ui';
import ReviewsList from '../components/ReviewsList';
import ReviewForm from '../components/ReviewForm';
import ProductCompliance from '../components/ProductCompliance';
import ProductCard from '../components/ProductCard';
import ProductViewer from '../components/three/ProductViewer';
import { honestCompareAt } from '../data/priceHistory';

export default function ProductPage() {
  const { id } = useParams();
  const { t, money, pick, num } = useLocale();
  const { add } = useCart();
  const { settings } = useCompliance();
  const { toast } = useToast();
  const { has, toggle } = useWishlist();

  const product = getProduct(id);
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="mx-auto max-w-shell px-5 py-24 text-center">
        <h1 className="font-serif text-2xl text-plum">{t('common.notFound')}</h1>
        <Link to="/shop" className="btn-primary mt-6">
          {t('common.backHome')}
        </Link>
      </div>
    );
  }

  const name = pick(product.name);
  const wished = has(product.id);
  const soldOut = product.stock <= 0;
  const lowStock = product.stock > 0 && product.stock <= 5;
  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const compareAt = honestCompareAt(product);

  const handleAdd = (event) => {
    add(product, qty, event.currentTarget);
    toast(t('toast.added', { name }));
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  const trust = [
    { Icon: Truck, label: t('service.shipping.title') },
    { Icon: RotateCcw, label: t('service.returns.title') },
    { Icon: ShieldCheck, label: t('service.secure.title') },
  ];

  return (
    <div className="mx-auto max-w-shell px-5 pb-16 pt-6 sm:px-8 lg:px-10">
      <nav aria-label="breadcrumb" className="mb-6 flex items-center gap-1.5 text-[11px] text-muted">
        <Link to="/" className="transition hover:text-brand">
          {t('nav.home')}
        </Link>
        <ChevronLeft className="h-3 w-3 rtl:rotate-180" aria-hidden="true" />
        <Link to="/shop" className="transition hover:text-brand">
          {t('nav.shop')}
        </Link>
        <ChevronLeft className="h-3 w-3 rtl:rotate-180" aria-hidden="true" />
        <span className="truncate text-plum">{name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <ProductViewer image={gallery[activeImage]} alt={pick(product.alt)} label={name} />
          {gallery.length > 1 ? (
            <ul className="mt-3 flex gap-2.5">
              {gallery.map((image, index) => (
                <li key={image}>
                  <button
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`${t('product.viewProduct')} ${num(index + 1)}`}
                    aria-pressed={activeImage === index}
                    className={`block h-20 w-16 overflow-hidden rounded-lg ring-2 transition ${
                      activeImage === index ? 'ring-brand' : 'ring-transparent hover:ring-brand/40'
                    }`}
                  >
                    <img
                      src={image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
          <p className="mt-2 text-[10px] text-muted">{t('product.imagesNote')}</p>
        </div>

        <div>
          <p className="text-[11px] font-medium text-muted">{t(product.catKey)}</p>
          <h1 className="mt-2 font-serif text-2xl leading-snug text-plum sm:text-3xl">{name}</h1>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <StarRating rating={product.rating} count={product.reviews} size="h-4 w-4" />
            {lowStock ? (
              <span className="rounded-full bg-brand/10 px-2.5 py-1 text-[11px] font-medium text-brand-dark">
                {t('product.lowStock', { count: num(product.stock) })}
              </span>
            ) : (
              <span className="rounded-full bg-success/10 px-2.5 py-1 text-[11px] font-medium text-success">
                {t('product.inStock')}
              </span>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-baseline gap-3">
            <p className="text-xl font-bold text-ink">{money(product.price)}</p>
            {compareAt ? (
              <p className="text-sm text-muted line-through" title={t('product.compareAtNote')}>
                {money(compareAt)}
              </p>
            ) : null}
            <p className="w-full text-[10px] text-muted">
              {t('vat.included', { rate: num(settings.commerce.vatRate) })}
            </p>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-ink/75">{pick(product.desc)}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <QuantityStepper value={qty} max={product.stock} onChange={setQty} />
            <button
              type="button"
              onClick={handleAdd}
              disabled={soldOut}
              className="btn-primary flex-1 sm:flex-none"
            >
              {soldOut ? (
                t('product.outOfStock')
              ) : added ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" /> {t('product.added')}
                </>
              ) : (
                t('product.addToCart')
              )}
            </button>
            <button
              type="button"
              onClick={() => toggle(product.id)}
              aria-pressed={wished}
              aria-label={t(wished ? 'product.wishlistRemove' : 'product.wishlistAdd', { name })}
              className="grid h-12 w-12 place-items-center rounded-lg border border-blush-deep bg-white text-plum transition hover:border-brand/40 hover:text-brand"
            >
              <Heart
                className={`h-5 w-5 ${wished ? 'fill-brand text-brand' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>

          <ul className="mt-6 grid grid-cols-3 gap-2 border-y border-blush-deep/70 py-4">
            {trust.map(({ Icon, label }) => (
              <li key={label} className="flex flex-col items-center gap-1.5 text-center">
                <Icon className="h-4 w-4 text-brand" aria-hidden="true" />
                <span className="text-[10px] leading-tight text-muted">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ProductCompliance product={product} />

      <div className="mt-12 border-t border-blush-deep/70 pt-10">
        <ReviewForm productId={product.id} />
        <ReviewsList productId={product.id} />
      </div>

      <section aria-labelledby="similar-heading" className="mt-14">
        <h2 id="similar-heading" className="font-serif text-xl text-plum sm:text-2xl">
          {t('product.similar')}
        </h2>
        <div className="mt-5 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {getSimilar(product, 4).map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
