import { Link } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';

export default function NotFound() {
  const { t } = useI18n();

  return (
    <div className="page">
      <div className="shell empty-state">
        <p className="eyebrow">{t('notfound.eyebrow')}</p>
        <h1 className="page-title">
          {t('notfound.title1')} <span className="accent">{t('notfound.title2')}</span>
        </h1>
        <p className="muted">{t('notfound.text')}</p>
        <div className="empty-actions">
          <Link to="/" className="btn btn-primary">
            {t('common.backHome')}
          </Link>
          <Link to="/bikes" className="btn btn-ghost">
            {t('common.browseBikes')}
          </Link>
        </div>
      </div>
    </div>
  );
}
