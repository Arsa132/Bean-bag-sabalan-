import { Link, useSearchParams } from 'react-router-dom';
import { Heart, LogOut, Package, ShieldCheck, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useLocale } from '../i18n/LocaleContext';
import { readOrders } from '../lib/orders';
import { maskAddress, maskPhone } from '../lib/security';
import { getProduct } from '../data/products';
import ProductCard from '../components/ProductCard';
import AccountPrivacy from '../components/account/AccountPrivacy';

const TABS = [
  { id: 'profile', label: 'user.myAccount', Icon: User },
  { id: 'orders', label: 'user.orders', Icon: Package },
  { id: 'wishlist', label: 'user.wishlist', Icon: Heart },
  { id: 'privacy', label: 'user.privacy', Icon: ShieldCheck },
];

export default function AccountPage() {
  const { user, openLogin, signOut, addresses } = useAuth();
  const { ids } = useWishlist();
  const { t, money, num, date } = useLocale();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') ?? 'profile';

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-5 py-20 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-blush text-brand">
          <User className="h-7 w-7" aria-hidden="true" />
        </span>
        <h1 className="mt-4 font-serif text-xl text-plum">{t('auth.title')}</h1>
        <p className="mt-2 text-sm text-muted">{t('auth.subtitle')}</p>
        <button type="button" onClick={() => openLogin('signin')} className="btn-primary mt-6">
          {t('auth.signIn')}
        </button>
      </div>
    );
  }

  const orders = readOrders().filter(
    (order) => order.userId === user.id || order.userEmail === user.email,
  );
  const wishlistProducts = ids.map((id) => getProduct(id)).filter(Boolean);

  return (
    <div className="mx-auto max-w-4xl px-5 pb-20 pt-8 sm:px-8">
      <header className="flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-brand text-lg font-bold text-white">
          {user.name?.[0] ?? 'و'}
        </span>
        <div>
          <h1 className="font-serif text-xl text-plum sm:text-2xl">
            {t('user.hello', { name: user.name })}
          </h1>
          <p className="text-[12px] text-muted" dir="ltr">
            {user.mobile}
          </p>
        </div>
      </header>

      <div
        role="tablist"
        aria-label={t('user.myAccount')}
        className="mt-6 flex gap-1 overflow-x-auto rounded-xl bg-blush/60 p-1 no-scrollbar"
      >
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setParams({ tab: id }, { replace: true })}
            className={`flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2.5 text-[12px] font-medium transition ${
              tab === id ? 'bg-white text-plum shadow-card' : 'text-plum/60 hover:text-plum'
            }`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {t(label)}
          </button>
        ))}
      </div>

      <div className="mt-5">
        {tab === 'profile' ? (
          <div className="space-y-4">
            <section className="rounded-xl bg-white p-5 ring-1 ring-blush-deep/60">
              <h2 className="text-[12px] font-semibold text-plum">{t('user.myAccount')}</h2>
              <dl className="mt-3 grid gap-2 text-[13px] sm:grid-cols-2">
                <div>
                  <dt className="text-[11px] text-muted">{t('auth.name')}</dt>
                  <dd className="text-ink">{user.name}</dd>
                </div>
                <div>
                  <dt className="text-[11px] text-muted">{t('auth.mobile')}</dt>
                  <dd className="text-ink" dir="ltr">
                    {user.mobile}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-muted">{t('auth.email')}</dt>
                  <dd className="text-ink" dir="ltr">
                    {user.email}
                  </dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={signOut}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-blush-deep px-3 py-2 text-[12px] text-plum transition hover:bg-blush"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                {t('user.logout')}
              </button>
            </section>

            <section className="rounded-xl bg-white p-5 ring-1 ring-blush-deep/60">
              <h2 className="text-[12px] font-semibold text-plum">{t('address.saved')}</h2>
              <p className="mt-1 text-[10px] text-muted">{t('account.maskedNote')}</p>
              {addresses.length ? (
                <ul className="mt-3 space-y-2">
                  {addresses.map((address) => (
                    <li key={address.id} className="rounded-lg bg-blush/40 p-3 text-[12px] text-muted">
                      <span className="font-medium text-plum">{address.recipient}</span> ·{' '}
                      <span dir="ltr">{maskPhone(address.mobile)}</span>
                      <br />
                      {maskAddress(address.full)}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-[12px] text-muted">{t('address.selectFirst')}</p>
              )}
            </section>
          </div>
        ) : null}

        {tab === 'orders' ? (
          orders.length ? (
            <ul className="space-y-2.5">
              {orders.map((order) => (
                <li key={order.code}>
                  <Link
                    to={`/order/${order.code}`}
                    className="flex items-center justify-between gap-3 rounded-xl bg-white p-4 ring-1 ring-blush-deep/60 transition hover:ring-brand/40"
                  >
                    <div>
                      <p className="text-[13px] font-semibold text-plum" dir="ltr">
                        {order.number}
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted">{date(order.createdAt)}</p>
                    </div>
                    <div className="text-end">
                      <p className="text-[12px] font-semibold text-ink">
                        {money(order.totals.total)}
                      </p>
                      <p className="text-[11px] text-brand">
                        {t(
                          order.status === 'pending'
                            ? 'track.placed'
                            : `track.${order.status}`,
                        )}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-xl bg-white p-6 text-center text-[13px] text-muted ring-1 ring-blush-deep/60">
              {t('payment.emptyCart')}
            </p>
          )
        ) : null}

        {tab === 'privacy' ? <AccountPrivacy /> : null}

        {tab === 'wishlist' ? (
          wishlistProducts.length ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {wishlistProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="rounded-xl bg-white p-6 text-center text-[13px] text-muted ring-1 ring-blush-deep/60">
              {t('product.reviewsEmpty')}
            </p>
          )
        ) : null}
      </div>

    </div>
  );
}
