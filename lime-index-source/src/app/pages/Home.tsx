import { bySlug, featured, totalCards } from '../data/cards'
import { generalQuestion, telLink, waLink } from '../lib/contact'
import { useLang } from '../lib/i18n'
import { CardTile } from '../components/CardTile'
import { Arrow, ButtonLink, Container, Eyebrow, Reveal, SectionHead } from '../components/ui'
import { Link } from 'react-router'

const sets = ['BASE SET', 'JUNGLE', 'FOSSIL', 'TEAM ROCKET', "McDONALD'S", 'SILVER TEMPEST', '★']

export function Home() {
  const { t, lang, cardName, cardSet } = useLang()
  const hero = bySlug('gardevoir-swsh12tg-tg05')!

  return (
    <>
      <section className="relative overflow-hidden">
        <Container className="pb-16 pt-10 sm:pb-24 sm:pt-16">
          <div className="grid gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-10">
            <div>
              <Eyebrow>{t.home.eyebrow}</Eyebrow>
              <h1 className="font-display mt-6 text-[54px] leading-[0.9] text-paper sm:text-[78px] lg:text-[88px]">
                <span className="block">{t.home.titleA}</span>
                <span className="block italic text-lime">{t.home.titleB}</span>
              </h1>
              <p className="font-display mt-4 text-[24px] italic text-muted sm:text-[30px]">{t.home.titleC}</p>
              <p className="pretty mt-6 max-w-[30rem] text-[15.5px] leading-relaxed text-muted">{t.home.lead}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink to="/catalogue" size="lg">
                  {t.home.cta}
                  <Arrow />
                </ButtonLink>
                <ButtonLink to="/contact" variant="outline" size="lg">
                  {t.home.ctaSecond}
                </ButtonLink>
              </div>
              <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
                <div>
                  <dt className="label text-faint">{t.home.statCards}</dt>
                  <dd className="font-display mt-1.5 text-[34px] leading-none text-paper">{totalCards}</dd>
                </div>
                <div className="border-l border-line pl-4">
                  <dt className="label text-faint">{t.common.year}</dt>
                  <dd className="font-display mt-1.5 text-[34px] leading-none text-paper">1999–24</dd>
                </div>
                <div className="border-l border-line pl-4">
                  <dt className="label text-faint">{t.common.language}</dt>
                  <dd className="mt-2 text-[13px] leading-snug text-muted">PL · EN · RU</dd>
                </div>
              </dl>
            </div>

            <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[400px]">
              <div aria-hidden className="absolute -inset-4 border border-line" />
              <div aria-hidden className="absolute -bottom-4 -left-4 h-24 w-24 border-b border-l border-lime/50" />
              <div className="ticks card-shadow relative rotate-[-2deg] bg-panel p-4">
                <img src={hero.image} alt={`${cardName(hero)} — ${cardSet(hero)}`} className="w-full" fetchPriority="high" />
              </div>
              <div className="label absolute -right-3 top-10 rotate-3 bg-lime px-2.5 py-1.5 text-ink">{hero.number}</div>
              <div className="mt-8 flex items-end justify-between gap-4 border-t border-line pt-4">
                <div>
                  <p className="label text-faint">{t.home.heroTag}</p>
                  <p className="font-display mt-1.5 text-[26px] leading-none text-paper">{cardName(hero)}</p>
                </div>
                <Link to={`/card/${hero.slug}`} className="label flex items-center gap-2 text-lime hover:text-paper">
                  {t.common.view}
                  <Arrow className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <div className="overflow-hidden border-y border-line bg-lime py-3">
        <div className="flex w-max animate-marquee items-center gap-8" aria-hidden>
          {[...sets, ...sets, ...sets, ...sets].map((s, i) => (
            <span key={s + i} className="label flex shrink-0 items-center gap-8 text-ink">
              {s}
              <span className="size-1 bg-ink/50" />
            </span>
          ))}
        </div>
      </div>

      <section className="pt-20 sm:pt-28">
        <Container>
          <SectionHead
            eyebrow={t.home.catalogueEyebrow}
            title={t.home.catalogueTitle}
            action={
              <ButtonLink to="/catalogue" variant="ghost" className="px-0">
                {t.home.viewAll}
                <Arrow />
              </ButtonLink>
            }
          />
          <p className="mt-5 max-w-xl text-[14.5px] leading-relaxed text-muted">{t.home.catalogueLead}</p>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {featured.map((card, i) => (
              <Reveal key={card.slug} delay={(i % 4) * 0.05}>
                <CardTile card={card} priority={i < 4} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="mt-20 border-y border-line bg-panel sm:mt-28">
        <Container className="py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>{t.home.stepsEyebrow}</Eyebrow>
              <h2 className="font-display mt-3 text-[40px] text-paper sm:text-[56px]">{t.home.stepsTitle}</h2>
            </div>
            <ButtonLink to="/order" variant="outline">
              {t.nav.order}
              <Arrow />
            </ButtonLink>
          </div>
          <ol className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-3">
            {t.home.steps.map((step, i) => (
              <li key={step.title} className="bg-ink p-6 sm:p-8">
                <p className="font-display text-[54px] leading-none text-lime">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-6 text-[16px] font-medium text-paper">{step.title}</h3>
                <p className="pretty mt-2 text-[14px] leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="pt-20 sm:pt-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <Eyebrow>{t.home.contactEyebrow}</Eyebrow>
              <h2 className="font-display mt-3 text-[44px] leading-[0.95] text-paper sm:text-[64px]">{t.home.contactTitle}</h2>
              <p className="pretty mt-5 max-w-md text-[15px] leading-relaxed text-muted">{t.home.contactLead}</p>
            </div>
            <div className="lg:pt-2">
              <a href={telLink} className="font-display block text-[40px] leading-none text-paper transition-colors hover:text-lime sm:text-[56px]">
                +48 789 888 174
              </a>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a href={waLink(generalQuestion(lang))} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2.5 bg-lime px-5 text-[12px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:bg-paper">
                  {t.common.whatsapp}
                  <Arrow className="size-3.5" />
                </a>
                <a href={telLink} className="inline-flex h-11 items-center border border-line2 px-5 text-[12px] font-medium uppercase tracking-[0.12em] text-paper transition-colors hover:border-lime hover:text-lime">
                  {t.common.call}
                </a>
                <Link to="/contact" className="inline-flex h-11 items-center border border-line2 px-5 text-[12px] font-medium uppercase tracking-[0.12em] text-paper transition-colors hover:border-lime hover:text-lime">
                  {t.nav.contact}
                </Link>
              </div>
              <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-faint">{t.contact.phoneNote}</p>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
