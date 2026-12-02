import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, ShoppingBag } from 'lucide-react';
import { DELIVERY_METHODS, useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useLocale } from '../i18n/LocaleContext';
import { findCity, findProvince } from '../data/provinces';
import { makeOrderCodes, readOrders, saveOrder } from '../lib/orders';
import { readReservation, releaseStock, reserveStock, validateStock } from '../lib/inventory';
import {
  PRIVACY_VERSION,
  TERMS_VERSION,
  vatBreakdown,
  recordConsent,
} from '../lib/compliance';
import CheckoutStepper from '../components/checkout/CheckoutStepper';
import AddressStep from '../components/checkout/AddressStep';
import PaymentStep from '../components/checkout/PaymentStep';
import OrderSuccess from '../components/checkout/OrderSuccess';
import { Spinner } from '../components/ui';

const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

export default function CheckoutPage() {
  const {
    items,
    subtotal,
    discount,
    shipping,
    total,
    coupon,
    deliveryMethod,
    clear,
  } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const { t, pick } = useLocale();

  const [step, setStep] = useState(1);
  const [address, setAddress] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [gateway, setGateway] = useState(false);
  const [order, setOrder] = useState(null);

  // One key per checkout session prevents duplicate orders from a double click.
  const idempotencyKey = useRef(
    `co_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`,
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [step]);

  // Reserve stock while the customer completes payment; the hold expires on its own.
  useEffect(() => {
    const active = readReservation();
    if (!active || active.expired) {
      reserveStock(items.map((item) => ({ id: item.id, qty: item.qty })));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (order) return <OrderSuccess order={order} />;

  if (!items.length) {
    return (
      <div className="mx-auto max-w-lg px-5 py-20 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-blush text-brand">
          <ShoppingBag className="h-7 w-7" aria-hidden="true" />
        </span>
        <p className="mt-4 text-sm text-muted">{t('payment.emptyCart')}</p>
        <Link to="/cart" className="btn-primary mt-5">
          {t('payment.goToCart')}
        </Link>
      </div>
    );
  }

  const placeOrder = async ({ method, termsAccepted }) => {
    if (submitting) return;

    // Idempotency: a repeated submit returns the order already created.
    const duplicate = readOrders().find(
      (item) => item.idempotencyKey === idempotencyKey.current,
    );
    if (duplicate) {
      setOrder(duplicate);
      return;
    }

    // Re-check stock at payment time before charging.
    const shortages = validateStock(items.map((item) => ({ id: item.id, qty: item.qty })));
    if (shortages.length) {
      toast(
        t('checkout.stockError', {
          items: shortages.map((line) => pick(line.name)).join('، '),
        }),
      );
      return;
    }

    setSubmitting(true);

    if (method === 'online') {
      setGateway(true);
      await wait(1400);
      setGateway(false);
    }
    await wait(450);

    const delivery = DELIVERY_METHODS[deliveryMethod];
    const eta = new Date();
    eta.setDate(eta.getDate() + delivery.maxDays);
    const codes = makeOrderCodes();
    const vat = vatBreakdown(total);
    const owner = user?.id ?? 'guest';

    if (termsAccepted) {
      recordConsent(owner, { type: 'terms', version: TERMS_VERSION, source: 'checkout' });
      recordConsent(owner, { type: 'privacy', version: PRIVACY_VERSION, source: 'checkout' });
    }

    const created = {
      ...codes,
      createdAt: new Date().toISOString(),
      status: method === 'online' ? 'paid' : 'pending',
      payment: method,
      userId: user?.id ?? null,
      idempotencyKey: idempotencyKey.current,
      consent: termsAccepted
        ? { terms: TERMS_VERSION, privacy: PRIVACY_VERSION, at: new Date().toISOString() }
        : null,
      vat: { rate: vat.rate, amount: vat.vat },
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        qty: item.qty,
        image: item.image,
      })),
      address: {
        recipient: address.recipient,
        mobile: address.mobile,
        province: findProvince(address.provinceId)?.name ?? { fa: '', en: '' },
        city: findCity(address.provinceId, address.cityId)?.name ?? { fa: '', en: '' },
        full: address.full,
        postal: address.postal,
        unit: address.unit,
        note: address.note,
      },
      delivery: {
        id: delivery.id,
        price: shipping,
        eta: eta.toISOString(),
      },
      totals: { subtotal, discount, shipping, total },
      coupon,
      userName: user?.name ?? null,
      userEmail: user?.email ?? null,
    };

    saveOrder(created);
    releaseStock();
    setOrder(created);
    clear();
    setSubmitting(false);
    toast(t('toast.orderPlaced'));
  };

  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-6 sm:px-8 sm:pt-8">
      <div className="flex flex-col items-center gap-3">
        <h1 className="font-serif text-2xl text-plum sm:text-3xl">
          {step === 1 ? t('address.title') : t('payment.title')}
        </h1>
        <CheckoutStepper current={step} />
      </div>

      <div className="mt-7">
        <div key={step} className="step-enter">
          {step === 1 ? (
            <AddressStep
              onNext={(chosen) => {
                setAddress(chosen);
                setStep(2);
              }}
            />
          ) : (
            <PaymentStep
              address={address}
              submitting={submitting}
              onBack={() => setStep(1)}
              onPlace={placeOrder}
            />
          )}
        </div>
      </div>

      <p className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-muted">
        <Lock className="h-3 w-3 text-brand" aria-hidden="true" />
        {t('checkout.secure')} · {pick({ fa: 'ولوتیک بیوتی', en: 'Velvetique Beauty' })}
      </p>

      {gateway ? (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-plum/60 p-6 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white px-7 py-8 text-center shadow-lift">
            <Spinner className="mx-auto h-8 w-8 text-brand" />
            <p className="mt-4 text-sm font-semibold text-plum">{t('payment.gateway')}</p>
            <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
              {t('payment.gatewayHint')}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
