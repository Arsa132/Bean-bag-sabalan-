import { Facebook, Instagram, Youtube } from 'lucide-react';

const socials = [
  { label: 'Velvetique Beauty on Facebook', href: '#', Icon: Facebook },
  { label: 'Velvetique Beauty on Instagram', href: '#', Icon: Instagram },
  { label: 'Velvetique Beauty on YouTube', href: '#', Icon: Youtube },
];

export default function AnnouncementBar() {
  return (
    <div className="bg-brand text-white">
      <div className="relative mx-auto flex max-w-shell items-center justify-center px-4 py-2.5 sm:px-8 lg:px-10">
        <p className="text-center text-[10px] font-medium uppercase leading-relaxed tracking-[0.16em] sm:text-[11px] sm:tracking-[0.2em]">
          Free Shipping on orders over <span className="font-semibold">₹999</span>
          <span aria-hidden="true" className="mx-2 text-white/50 sm:mx-3">
            |
          </span>
          Use code <span className="font-semibold">GLOW15</span> for 15% OFF
        </p>

        <ul className="absolute right-4 hidden items-center gap-3.5 sm:right-8 sm:flex lg:right-10">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                className="block text-white/80 transition duration-200 hover:text-white focus-visible:ring-offset-brand"
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
