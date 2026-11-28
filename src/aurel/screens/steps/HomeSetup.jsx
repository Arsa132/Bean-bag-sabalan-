import { useState } from 'react';
import { useAurel } from '../../store';
import { Chip, Field, PearlButton, Segmented, Toggle } from '../../components/ui';

const ROOMS = ['living', 'bedroom', 'kitchen', 'office', 'garden'];

export default function HomeSetup({ onNext, editMode = false }) {
  const { t, draft, patchSection } = useAurel();
  const [form, setForm] = useState(draft.home);
  const [errors, setErrors] = useState({});

  const toggleRoom = (room) => {
    setForm((current) => ({
      ...current,
      rooms: current.rooms.includes(room)
        ? current.rooms.filter((item) => item !== room)
        : [...current.rooms, room],
    }));
    setErrors((current) => ({ ...current, rooms: undefined }));
  };

  const submit = () => {
    const next = {};
    if (!form.homeName.trim()) next.homeName = t('err.homeName');
    if (!form.rooms.length) next.rooms = t('err.rooms');
    setErrors(next);
    if (Object.keys(next).length) return;
    patchSection('home', form);
    onNext(form);
  };

  return (
    <div className="step">
      <div className="step-scroll">
        <div className="step-head">
          <p className="eyebrow">{t('steps.home')}</p>
          <h1 className="title">{t('home.title')}</h1>
          <p className="sub">{t('home.sub')}</p>
        </div>

        <div className="form">
          <Field
            label={t('home.name')}
            placeholder={t('home.name.ph')}
            autoComplete="organization"
            value={form.homeName}
            onChange={(event) => {
              setForm((current) => ({ ...current, homeName: event.target.value }));
              setErrors((current) => ({ ...current, homeName: undefined }));
            }}
            error={errors.homeName}
          />

          <div className="field-wrap">
            <p className="field-label">{t('home.rooms')}</p>
            <div className="chips">
              {ROOMS.map((room) => (
                <Chip key={room} selected={form.rooms.includes(room)} onClick={() => toggleRoom(room)}>
                  {t(`room.${room}`)}
                </Chip>
              ))}
            </div>
            {errors.rooms ? (
              <p className="field-error" role="alert">
                {errors.rooms}
              </p>
            ) : (
              <p className="field-hint">{t('home.roomsHint')}</p>
            )}
          </div>

          <div className="card">
            <p className="eyebrow">{t('home.prefs')}</p>

            <div className="pref-row quiet">
              <span>{t('home.quiet')}</span>
              <div className="time-row">
                <label className="sr-only" htmlFor="quiet-from">
                  {t('home.quietFrom')}
                </label>
                <input
                  id="quiet-from"
                  type="time"
                  className="field-input time-input"
                  value={form.quietFrom}
                  onChange={(event) => setForm((current) => ({ ...current, quietFrom: event.target.value }))}
                />
                <span className="muted" aria-hidden="true">
                  —
                </span>
                <label className="sr-only" htmlFor="quiet-to">
                  {t('home.quietTo')}
                </label>
                <input
                  id="quiet-to"
                  type="time"
                  className="field-input time-input"
                  value={form.quietTo}
                  onChange={(event) => setForm((current) => ({ ...current, quietTo: event.target.value }))}
                />
              </div>
            </div>

            <div className="pref-row">
              <span>{t('home.temp')}</span>
              <Segmented
                label={t('home.temp')}
                value={form.unit}
                onChange={(unit) => setForm((current) => ({ ...current, unit }))}
                options={[
                  { value: 'C', label: '°C' },
                  { value: 'F', label: '°F' },
                ]}
              />
            </div>

            <div className="pref-row">
              <span className="pref-copy">
                <span>{t('home.notifications')}</span>
                <span className="muted small">{t('home.notificationsSub')}</span>
              </span>
              <Toggle
                checked={form.notifications}
                onChange={(notifications) => setForm((current) => ({ ...current, notifications }))}
                label={t('home.notifications')}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="step-footer">
        <PearlButton onClick={submit}>{editMode ? t('home.save') : t('home.submit')}</PearlButton>
      </div>
    </div>
  );
}
