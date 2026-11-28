import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useAurel } from '../store';
import { num } from '../i18n';
import { PearlButton } from '../components/ui';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function PlaceIcon() {
  return <span className="ic-place" />;
}

function ConnectIcon() {
  return (
    <span className="ic-connect">
      <i />
      <i />
      <i />
    </span>
  );
}

function LiveIcon() {
  return (
    <span className="ic-live">
      <i />
    </span>
  );
}

export default function HowItWorks({ onClose, onStart }) {
  const { t, lang, joinWaitlist, toast } = useAurel();
  const [index, setIndex] = useState(0);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const trackRef = useRef(null);

  const cards = [
    { key: 'place', icon: <PlaceIcon /> },
    { key: 'connect', icon: <ConnectIcon /> },
    { key: 'live', icon: <LiveIcon /> },
  ];

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const next = Math.round(Math.abs(track.scrollLeft) / track.clientWidth);
    setIndex(Math.max(0, Math.min(cards.length - 1, next)));
  };

  const goTo = (next) => {
    const track = trackRef.current;
    const card = track?.children[next];
    card?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  const submitWaitlist = (event) => {
    event.preventDefault();
    if (!EMAIL.test(email.trim())) {
      setError(t('err.email'));
      return;
    }
    joinWaitlist(email.trim());
    setEmail('');
    setError('');
    toast(t('how.notified'));
  };

  return (
    <div className="how">
      <div className="how-top">
        <p className="eyebrow">{t('how.title')}</p>
        <button type="button" className="icon-btn press" onClick={onClose} aria-label={t('common.close')}>
          <ChevronDown size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="how-track" ref={trackRef} onScroll={handleScroll}>
        {cards.map((card, i) => (
          <article className="how-card" key={card.key}>
            <span className="how-icon">{card.icon}</span>
            <h2>{t(`how.${card.key}.t`)}</h2>
            <p>{t(`how.${card.key}.b`)}</p>
            {i === cards.length - 1 && (
              <PearlButton onClick={onStart} className="how-cta">
                {t('cta.preorder')}
              </PearlButton>
            )}
          </article>
        ))}
      </div>

      <div className="dots">
        {cards.map((card, i) => (
          <button
            key={card.key}
            type="button"
            className="dot"
            aria-label={t('how.dot', { n: num(i + 1, lang) })}
            aria-current={index === i ? 'step' : undefined}
            onClick={() => goTo(i)}
          >
            <span className={index === i ? 'is-on' : ''} />
          </button>
        ))}
      </div>

      <div className="waitlist">
        <p>{t('how.waitlist')}</p>
        <form className="waitlist-row" onSubmit={submitWaitlist} noValidate>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError('');
            }}
            placeholder={t('how.email')}
            aria-label={t('how.email')}
            aria-invalid={error ? 'true' : undefined}
            autoComplete="email"
          />
          <button type="submit" className="mini-btn press">
            {t('how.notify')}
          </button>
        </form>
        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
