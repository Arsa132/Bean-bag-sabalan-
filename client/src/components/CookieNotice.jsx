import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';

const KEY = 'samanboy.cookie-notice.v1';
const LEGACY_KEY = 'ridex.cookie-notice.v1';

export default function CookieNotice() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY) && !localStorage.getItem(LEGACY_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const dismiss = () => {
    try {
      localStorage.setItem(KEY, 'dismissed');
    } catch {
      /* storage may be unavailable */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-notice" role="region" aria-label={t('cookie.btn')}>
      <p>
        {t('cookie.text')}
        <Link to="/privacy">{t('cookie.privacyLink')}</Link>.
      </p>
      <div className="cookie-actions">
        <button type="button" className="btn btn-primary btn-sm" onClick={dismiss}>
          {t('cookie.btn')}
        </button>
      </div>
    </div>
  );
}
