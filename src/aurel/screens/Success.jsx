import { useAurel } from '../store';
import { dateRange } from '../i18n';
import Device from '../components/Device';
import { GhostButton, LangSwitch, PearlButton } from '../components/ui';

export default function Success({ result, onSetupHome, onBackHome }) {
  const { t, lang } = useAurel();
  const { user, preorder } = result;
  const firstName = user.name.split(' ')[0];

  return (
    <div className="screen success">
      <span className="success-glow" aria-hidden="true" />
      <div className="success-lang">
        <LangSwitch />
      </div>

      <div className="success-stage">
        <span className="ring ring-1" aria-hidden="true" />
        <span className="ring ring-2" aria-hidden="true" />
        <Device color={preorder.color} size={0.82} glow={1.7} />
      </div>

      <div className="success-body">
        <p className="eyebrow">{t('success.eyebrow')}</p>
        <h1 className="headline">{t('success.title', { name: firstName })}</h1>
        <p className="sub">{t('success.sub', { color: t(`color.${preorder.color}`) })}</p>

        <dl className="receipt">
          <div>
            <dt>{t('success.number')}</dt>
            <dd>{preorder.order_number}</dd>
          </div>
          <div>
            <dt>{t('success.delivery')}</dt>
            <dd>{dateRange(preorder.delivery_from, preorder.delivery_to, lang)}</dd>
          </div>
        </dl>

        <div className="actions">
          <PearlButton onClick={onSetupHome}>{t('success.setup')}</PearlButton>
          <GhostButton onClick={onBackHome}>{t('success.home')}</GhostButton>
        </div>
      </div>
    </div>
  );
}
