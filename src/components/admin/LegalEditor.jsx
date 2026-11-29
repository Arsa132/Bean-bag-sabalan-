import { useState } from 'react';
import { Save } from 'lucide-react';
import { getLegalDoc, legalDocs, legalOrder } from '../../content/legal';
import { useCompliance } from '../../context/ComplianceContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useLocale } from '../../i18n/LocaleContext';
import { logAudit } from '../../lib/compliance';

const area =
  'mt-1 w-full rounded-lg border border-blush-deep bg-white px-3 py-2 text-[11px] leading-relaxed text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25';

function DocEditor({ slug }) {
  const { settings, updateSettings } = useCompliance();
  const { user } = useAuth();
  const { toast } = useToast();
  const { t, pick } = useLocale();
  const doc = getLegalDoc(slug, settings.legal.overrides);

  const [intro, setIntro] = useState({ fa: doc.intro.fa, en: doc.intro.en });
  const [sections, setSections] = useState(() =>
    doc.sections.map((section) => ({
      id: section.id,
      title: section.title,
      fa: (section.body.fa ?? []).join('\n\n'),
      en: (section.body.en ?? []).join('\n\n'),
    })),
  );

  const save = (event) => {
    event.preventDefault();
    const nextSections = {};
    sections.forEach((section) => {
      nextSections[section.id] = {
        fa: section.fa.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean),
        en: section.en.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean),
      };
    });
    updateSettings(
      {
        legal: {
          overrides: {
            ...(settings.legal.overrides ?? {}),
            [slug]: { intro, sections: nextSections },
          },
        },
      },
      `legal:${slug}`,
    );
    logAudit({ actor: user, action: 'legal.updated', detail: slug });
    toast(t('admin.saved'));
  };

  return (
    <form onSubmit={save} className="space-y-4">
      <div>
        <label htmlFor="legal-intro-fa" className="text-[11px] text-muted">
          {t('admin.legalIntro')} (FA)
        </label>
        <textarea
          id="legal-intro-fa"
          rows={3}
          value={intro.fa}
          onChange={(event) => setIntro((current) => ({ ...current, fa: event.target.value }))}
          className={area}
        />
        <label htmlFor="legal-intro-en" className="mt-2 block text-[11px] text-muted">
          {t('admin.legalIntro')} (EN)
        </label>
        <textarea
          id="legal-intro-en"
          rows={3}
          dir="ltr"
          value={intro.en}
          onChange={(event) => setIntro((current) => ({ ...current, en: event.target.value }))}
          className={area}
        />
      </div>

      {sections.map((section, index) => (
        <div key={section.id} className="rounded-xl bg-blush/30 p-4">
          <h3 className="text-[11px] font-semibold text-plum">{pick(section.title)}</h3>
          <label htmlFor={`legal-${section.id}-fa`} className="mt-2 block text-[10px] text-muted">
            {t('admin.legalSection')} (FA)
          </label>
          <textarea
            id={`legal-${section.id}-fa`}
            rows={4}
            value={section.fa}
            onChange={(event) =>
              setSections((current) =>
                current.map((item, itemIndex) =>
                  itemIndex === index ? { ...item, fa: event.target.value } : item,
                ),
              )
            }
            className={area}
          />
          <label htmlFor={`legal-${section.id}-en`} className="mt-2 block text-[10px] text-muted">
            {t('admin.legalSection')} (EN)
          </label>
          <textarea
            id={`legal-${section.id}-en`}
            rows={4}
            dir="ltr"
            value={section.en}
            onChange={(event) =>
              setSections((current) =>
                current.map((item, itemIndex) =>
                  itemIndex === index ? { ...item, en: event.target.value } : item,
                ),
              )
            }
            className={area}
          />
        </div>
      ))}

      <button type="submit" className="btn-primary">
        <Save className="h-4 w-4" aria-hidden="true" />
        {t('admin.save')}
      </button>
    </form>
  );
}

export default function LegalEditor() {
  const { settings, updateSettings } = useCompliance();
  const { user } = useAuth();
  const { t, pick, date } = useLocale();
  const [slug, setSlug] = useState('terms');
  const [reviewed, setReviewed] = useState(settings.legal.reviewedByLawyer);
  const [reviewedAt, setReviewedAt] = useState(
    settings.legal.reviewedAt ? settings.legal.reviewedAt.slice(0, 10) : '',
  );

  const saveReview = () => {
    updateSettings(
      {
        legal: {
          reviewedByLawyer: reviewed,
          reviewedAt: reviewed ? reviewedAt || new Date().toISOString().slice(0, 10) : null,
        },
      },
      'legal:review',
    );
    logAudit({ actor: user, action: 'legal.review', detail: reviewed ? 'reviewed' : 'unreviewed' });
  };

  return (
    <div className="space-y-4">
      <section className="rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
        <h2 className="font-serif text-base text-plum">{t('admin.tabLegal')}</h2>
        <p className="mt-1 text-[11px] leading-relaxed text-muted">{t('admin.legalCopy')}</p>

        <label className="mt-3 flex items-start gap-2 rounded-lg bg-blush/40 p-3 text-[11px] text-plum">
          <input
            type="checkbox"
            checked={reviewed}
            onChange={(event) => setReviewed(event.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-blush-deep text-brand focus:ring-brand/30"
          />
          <span>
            {t('admin.legalReviewed')}
            {reviewedAt ? (
              <span className="mt-0.5 block text-[10px] text-muted">
                {t('admin.legalReviewedAt')}: {date(reviewedAt)}
              </span>
            ) : null}
          </span>
        </label>
        {reviewed ? (
          <div className="mt-2 flex flex-wrap items-end gap-2">
            <div>
              <label htmlFor="legal-review-date" className="text-[10px] text-muted">
                {t('admin.legalReviewedAt')}
              </label>
              <input
                id="legal-review-date"
                type="date"
                value={reviewedAt}
                onChange={(event) => setReviewedAt(event.target.value)}
                className="mt-1 rounded-lg border border-blush-deep bg-white px-3 py-1.5 text-[11px]"
                dir="ltr"
              />
            </div>
            <button type="button" onClick={saveReview} className="btn-ghost py-2 text-[11px]">
              {t('common.save')}
            </button>
          </div>
        ) : (
          <button type="button" onClick={saveReview} className="btn-ghost mt-2 py-2 text-[11px]">
            {t('common.save')}
          </button>
        )}
      </section>

      <section className="rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
        <div className="flex flex-wrap gap-1.5">
          {legalOrder.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setSlug(key)}
              aria-pressed={slug === key}
              className={`rounded-full px-3 py-1.5 text-[11px] transition ${
                slug === key ? 'bg-brand text-white' : 'bg-blush text-plum hover:bg-blush-deep/70'
              }`}
            >
              {pick(legalDocs[key].title)}
            </button>
          ))}
        </div>
        <div className="mt-4">
          <DocEditor key={slug} slug={slug} />
        </div>
      </section>
    </div>
  );
}
