import { generalQuestion, smsLink, telLink, waLink } from '../lib/contact'
import { useLang } from '../lib/i18n'
import { Arrow, ButtonLink, Container, Eyebrow, Reveal } from '../components/ui'

export function Contact() {
  const { t, lang } = useLang()

  const details = [
    { title: t.contact.hoursTitle, body: t.contact.hours },
    { title: t.contact.locationTitle, body: t.contact.location },
  ]

  return (
    <Container className="pt-10 sm:pt-14">
      <div className="grid gap-8 lg:grid-cols-[1fr_420px] lg:items-end">
        <div>
          <Eyebrow>{t.contact.eyebrow}</Eyebrow>
          <h1 className="font-display mt-3 text-[56px] leading-[0.92] text-paper sm:text-[92px]">{t.contact.title}</h1>
        </div>
        <p className="pretty text-[15px] leading-relaxed text-muted lg:pb-3">{t.contact.lead}</p>
      </div>

      <section className="mt-12 grid gap-px border border-line bg-line lg:grid-cols-[1.2fr_0.8fr]">
        <div className="bg-panel p-7 sm:p-10">
          <p className="label text-faint">{t.contact.phoneTitle}</p>
          <a href={telLink} className="font-display mt-3 block break-words text-[42px] leading-none text-paper transition-colors hover:text-lime sm:text-[62px]">
            +48 789 888 174
          </a>
          <p className="pretty mt-4 max-w-sm text-[13.5px] leading-relaxed text-muted">{t.contact.phoneNote}</p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <a
              href={waLink(generalQuestion(lang))}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2.5 bg-lime px-5 text-[12px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:bg-paper"
            >
              {t.common.whatsapp}
              <Arrow className="size-3.5" />
            </a>
            <a href={telLink} className="inline-flex h-11 items-center border border-line2 px-5 text-[12px] font-medium uppercase tracking-[0.12em] text-paper transition-colors hover:border-lime hover:text-lime">
              {t.common.call}
            </a>
            <a href={smsLink(generalQuestion(lang))} className="inline-flex h-11 items-center border border-line2 px-5 text-[12px] font-medium uppercase tracking-[0.12em] text-paper transition-colors hover:border-lime hover:text-lime">
              {t.common.sms}
            </a>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-8 bg-ink p-7 sm:p-10">
          {details.map((d) => (
            <div key={d.title}>
              <p className="label text-faint">{d.title}</p>
              <p className="pretty mt-2 max-w-xs text-[14px] leading-relaxed text-paper">{d.body}</p>
            </div>
          ))}
          <p className="label text-lime">WhatsApp · SMS · PL / EN / RU</p>
        </div>
      </section>

      <section className="mt-16 sm:mt-24">
        <div className="flex items-end justify-between gap-6 border-b border-line pb-5">
          <h2 className="font-display text-[36px] text-paper sm:text-[48px]">{t.contact.faqTitle}</h2>
          <span className="label hidden text-faint sm:block">FAQ</span>
        </div>
        <div className="mt-2">
          {t.contact.faq.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.04}>
              <details className="group border-b border-line [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 text-[16px] text-paper transition-colors hover:text-lime">
                  <span className="flex gap-4">
                    <span className="label mt-1 text-faint">{String(i + 1).padStart(2, '0')}</span>
                    {item.q}
                  </span>
                  <span aria-hidden className="mt-0.5 grid size-6 shrink-0 place-items-center border border-line2 text-[14px] text-lime transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pretty max-w-2xl pb-6 pl-9 text-[14px] leading-relaxed text-muted">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-16 border border-line bg-panel p-7 sm:p-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="label text-faint">{t.order.eyebrow}</p>
            <p className="font-display mt-2 text-[32px] leading-tight text-paper">{t.order.title}</p>
          </div>
          <ButtonLink to="/order" size="lg">
            {t.order.submit}
            <Arrow className="size-3.5" />
          </ButtonLink>
        </div>
      </section>
    </Container>
  )
}
