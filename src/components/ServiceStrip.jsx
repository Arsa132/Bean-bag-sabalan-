import { Headset, RotateCcw, ShieldCheck, Truck } from 'lucide-react';

const services = [
  { Icon: Truck, title: 'Free Shipping', copy: 'On orders over ₹999' },
  { Icon: RotateCcw, title: 'Easy Returns', copy: '15 days return policy' },
  { Icon: ShieldCheck, title: 'Secure Payment', copy: '100% secure checkout' },
  { Icon: Headset, title: '24/7 Support', copy: "We're here to help" },
];

export default function ServiceStrip() {
  return (
    <section aria-label="Service guarantees" className="border-y border-blush-deep/70 bg-white">
      <ul className="mx-auto grid max-w-shell grid-cols-2 gap-x-5 gap-y-8 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-4 lg:px-10">
        {services.map(({ Icon, title, copy }) => (
          <li key={title} className="flex items-center gap-3 sm:gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blush text-brand">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-plum sm:text-[11px]">
                {title}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-muted sm:text-[13px]">{copy}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
