import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, FileText, Mail, Scale, ShieldCheck } from 'lucide-react';
import { getLegalDoc, legalDocs, legalOrder } from '../content/legal';
import { useCompliance } from '../context/ComplianceContext';
import { useLocale } from '../i18n/LocaleContext';
import SellerIdentity from '../components/SellerIdentity';
import TrustBadges from '../components/TrustBadges';

export default function LegalPage() {
  const { slug } = useParams();
  const { settings } = useCompliance();
  const { t, pick, date } = useLocale();
  const doc = getLegalDoc(slug, settings.legal.overrides);

  if (!doc) {
    return (
      <div className="mx-auto max-w-md px-5 py-24 text-center">
        <FileText className="mx-auto h-8 w-8 text-brand" aria-hidden="true" />
        <h1 className="mt-3 font-serif text-2xl text-plum">{t('error.notFoundTitle')}</h1>
        <p className="mt-2 text-sm text-muted">{t('error.notFoundCopy')}</p>
        <Link to="/legal/terms" className="btn-primary mt-6">
          {t('legal.related')}
        </Link>
      </div>
    );
  }

  const contactEmail = settings.seller.email || 'support@velvetique.example';

  return (
    <div className="mx-auto max-w-shell px-5 pb-20 pt-8 sm:px-8 lg:px-10">
      <nav aria-label="breadcrumb" className="mb-5 flex items-center gap-1.5 text-[11px] text-muted">
        <Link to="/" className="transition hover:text-brand">
          {t('nav.home')}
        </Link>
        <ArrowLeft className="h-3 w-3 rotate-180 rtl:rotate-0" aria-hidden="true" />
        <span className="text-plum">{pick(doc.title)}</span>
      </nav>

      <header className="max-w-2xl">
        <p className="flex items-center gap-1.5 text-[11px] font-medium text-brand">
          <Scale className="h-3.5 w-3.5" aria-hidden="true" />
          {t('legal.related')}
        </p>
        <h1 className="mt-2 font-serif text-2xl leading-snug text-plum sm:text-3xl">
          {pick(doc.title)}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">{pick(doc.summary)}</p>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-muted">
          <span className="rounded-full bg-blush px-2.5 py-1">
            {t('legal.lastUpdated', { date: date(doc.updated) })}
          </span>
          <span className="rounded-full bg-blush/60 px-2.5 py-1">
            {t('legal.version', { version: doc.version })}
          </span>
        </div>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav aria-label={t('legal.toc')} className="rounded-xl bg-white p-4 ring-1 ring-blush-deep/60">
            <h2 className="text-[11px] font-semibold text-plum">{t('legal.toc')}</h2>
            <ol className="mt-3 space-y-1.5">
              {doc.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block rounded px-2 py-1.5 text-[11px] leading-snug text-muted transition hover:bg-blush hover:text-plum"
                  >
                    {pick(section.title)}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <nav aria-label={t('legal.related')} className="mt-4 rounded-xl bg-white p-4 ring-1 ring-blush-deep/60">
            <h2 className="text-[11px] font-semibold text-plum">{t('legal.related')}</h2>
            <ul className="mt-3 space-y-1">
              {legalOrder
                .filter((key) => key !== slug)
                .map((key) => (
                  <li key={key}>
                    <Link
                      to={`/legal/${key}`}
                      className="block rounded px-2 py-1.5 text-[11px] text-muted transition hover:bg-blush hover:text-plum"
                    >
                      {pick(legalDocs[key].title)}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        </aside>

        <article className="min-w-0">
          <div
            className={`flex items-start gap-2.5 rounded-xl p-4 text-[11px] leading-relaxed ${
              settings.legal.reviewedByLawyer
                ? 'bg-success/10 text-success'
                : 'bg-gold/15 text-plum ring-1 ring-gold/40'
            }`}
          >
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>
              {settings.legal.reviewedByLawyer
                ? `${t('legal.reviewed')} ${
                    settings.legal.reviewedAt
                      ? t('legal.reviewedAt', { date: date(settings.legal.reviewedAt) })
                      : ''
                  }`
                : t('legal.lawyerNote')}
            </p>
          </div>

          <p className="mt-5 text-[13px] leading-[1.9] text-ink/80">{pick(doc.intro)}</p>

          <div className="mt-6 space-y-7">
            {doc.sections.map((section) => {
              const paragraphs = pick(section.body) || [];
              const items = section.list ? pick(section.list) : null;
              return (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="font-serif text-lg text-plum">{pick(section.title)}</h2>
                  <div className="mt-2 space-y-2.5">
                    {paragraphs.map((paragraph, index) => (
                      <p key={index} className="text-[13px] leading-[1.9] text-ink/80">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  {items?.length ? (
                    <ul className="mt-2.5 list-disc space-y-1.5 ps-5 text-[13px] leading-relaxed text-ink/80">
                      {items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              );
            })}
          </div>

          <section className="mt-10 rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
            <h2 className="font-serif text-lg text-plum">{t('legal.sellerTitle')}</h2>
            <SellerIdentity tone="light" className="mt-3" />
            <div className="mt-4 border-t border-blush-deep/60 pt-4">
              <h3 className="text-[11px] font-semibold text-plum">{t('legal.trustTitle')}</h3>
              <TrustBadges tone="light" className="mt-2" />
            </div>
          </section>

          <section className="mt-4 flex flex-col gap-3 rounded-2xl bg-plum p-5 text-white sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-serif text-base">{t('legal.contactTitle')}</h2>
              <p className="mt-1 text-[11px] text-white/70">
                {t('supportPage.responsePromise', { hours: settings.seller.responsePromise })}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link to="/support" className="btn-primary bg-white/15 py-2.5 text-[12px]">
                {t('supportPage.title')}
              </Link>
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-4 py-2.5 text-[12px] font-medium text-white transition hover:bg-white/10"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {contactEmail}
              </a>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
