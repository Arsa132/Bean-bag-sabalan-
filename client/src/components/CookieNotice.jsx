import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const KEY = 'ridex.cookie-notice.v1';

export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setVisible(true);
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
    <div className="cookie-notice" role="region" aria-label="Cookie and storage notice">
      <p>
        This demo store uses your browser&apos;s local storage to remember your cart and wishlist. No advertising or
        tracking cookies are set. Read the <Link to="/privacy">privacy policy</Link>.
      </p>
      <div className="cookie-actions">
        <button type="button" className="btn btn-primary btn-sm" onClick={dismiss}>
          Got it
        </button>
      </div>
    </div>
  );
}
