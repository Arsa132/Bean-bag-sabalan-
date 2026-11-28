import { useState } from 'react';
import { useAurel } from '../store';
import Device from '../components/Device';
import { GhostButton, LangSwitch, PearlButton } from '../components/ui';
import HowItWorks from './HowItWorks';

export default function Welcome({ onStart, onSignIn }) {
  const { t } = useAurel();
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="screen welcome">
      <header className="topbar">
        <span className="wordmark">{t('brand')}</span>
        <LangSwitch />
      </header>

      <div className={`hero ${expanded ? 'is-dim' : ''}`}>
        <Device color="sage" className="hero-device" />
      </div>

      <section className={`sheet ${expanded ? 'is-expanded' : ''}`}>
        <span className="sheet-grab" aria-hidden="true" />

        <div className={`sheet-pane sheet-collapsed ${expanded ? 'is-hidden' : ''}`} aria-hidden={expanded}>
          <div className="sheet-inner">
            <h1 className="headline">{t('hero.title')}</h1>
            <p className="sub">{t('hero.sub')}</p>
            <div className="actions">
              <PearlButton onClick={onStart}>{t('cta.preorder')}</PearlButton>
              <GhostButton onClick={() => setExpanded(true)}>{t('cta.how')}</GhostButton>
            </div>
            <button type="button" className="text-link press" onClick={onSignIn}>
              {t('signin.prompt')}
            </button>
          </div>
        </div>

        <div className={`sheet-pane sheet-expanded ${expanded ? 'is-visible' : ''}`} aria-hidden={!expanded}>
          <HowItWorks onClose={() => setExpanded(false)} onStart={onStart} />
        </div>
      </section>
    </div>
  );
}
