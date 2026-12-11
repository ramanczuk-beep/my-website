import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import type { Card } from '../data/cards'

export type Lang = 'en' | 'ru'

const en = {
  nav: {
    catalogue: 'Catalogue',
    order: 'Order',
    contact: 'Contact',
    ask: 'Ask about a card',
    menu: 'Menu',
    close: 'Close',
    topbar: 'Warsaw, Poland · cards shipped across Europe',
  },
  common: {
    priceOnRequest: 'Price on request',
    view: 'View card',
    askPrice: 'Ask for price',
    allCards: 'All cards',
    card: 'card',
    cards: 'cards',
    phone: 'Phone',
    whatsapp: 'WhatsApp',
    call: 'Call',
    sms: 'SMS',
    back: 'Back to catalogue',
    from: 'From',
    cardNumber: 'Card number',
    set: 'Set',
    year: 'Year',
    language: 'Language',
    english: 'English',
    french: 'French',
    newerPrint: 'Newer print',
    print: 'Print',
    verify: 'Number to confirm',
    inStock: 'In stock',
    priceNote: 'I answer every price question myself. Send your name and phone number, and I will reply with the price and a photo of this exact card.',
  },
  status: {
    available: 'For sale',
    reserved: 'Reserved',
    sold: 'Sold',
  },
  home: {
    eyebrow: 'Pokémon singles, promos and vintage',
    titleA: 'Cards worth',
    titleB: 'keeping.',
    titleC: 'Priced on request.',
    lead: 'A small, hand-picked catalogue of Base Set classics, modern hits and McDonald’s promos. Pick a card, send your details, and I will reply with the price and a photo of the copy you get.',
    cta: 'Browse the catalogue',
    ctaSecond: 'Ask about a card',
    statCards: 'cards in the list',
    statYears: '1999 to 2024',
    statLang: 'Replies in PL, EN, RU',
    heroTag: 'Featured · Trainer Gallery',
    catalogueEyebrow: 'The list',
    catalogueTitle: 'Pick a card',
    catalogueLead: 'Photos are of the card model. Ask me and I will send a photo of the exact copy.',
    viewAll: 'See all 68 cards',
    stepsEyebrow: 'How it works',
    stepsTitle: 'Three steps, no account',
    steps: [
      { title: 'Choose a card', body: 'Walk the list and open the card you want. Every card has its set and number.' },
      { title: 'Fill in the form', body: 'Your full name, the card and a Polish phone number. It takes one minute.' },
      { title: 'Get the price', body: 'I call or write on WhatsApp with the price, the condition and delivery.' },
    ],
    contactEyebrow: 'Questions',
    contactTitle: 'One number for everything',
    contactLead: 'A question about a price, a condition, delivery, or a card that is not on the list — call or write. I am the person who packs the cards.',
  },
  catalogue: {
    eyebrow: 'The full list',
    title: 'Catalogue',
    lead: 'Base Set to McDonald’s promos. Prices are sent on request, so ask about any card.',
    search: 'Search by name or set',
    filters: { all: 'All', vintage: 'Vintage', modern: 'Modern', promo: 'Promos', energy: 'Energy' },
    empty: 'No card matches that search.',
    emptyHint: 'Clear the search, or ask me directly — I may have it in a box.',
    results: 'results',
  },
  detail: {
    specs: 'Card details',
    order: 'Order this card',
    ask: 'Ask about this card',
    conditionTitle: 'Condition',
    conditionBody: 'Condition and photos of the exact copy are sent with the price. Ask before you buy.',
    deliveryTitle: 'Delivery',
    deliveryBody: 'Shipped from Warsaw in a top loader and a bubble envelope. Tracked post across Poland and the EU.',
    related: 'More from the list',
    notFound: 'This card is not in the list.',
    soldLead: 'This card is sold.',
    soldNote: 'Ask me about this card anyway. I may have another copy, or I can look for one.',
    reserveNote: 'This card is reserved. Ask me — it may come back for sale.',
  },
  order: {
    eyebrow: 'Order',
    title: 'Tell me which card you want',
    lead: 'Fill in the form. I get your message on WhatsApp and reply with the price, the condition and the total. No account, no card payment on the site.',
    name: 'Full name',
    namePlaceholder: 'Anna Kowalska',
    card: 'Card you want',
    cardPlaceholder: 'Choose a card',
    phone: 'Polish phone number',
    phonePlaceholder: '512 345 678',
    phoneHint: '9 digits. The +48 prefix is added for you.',
    submit: 'Send the order',
    note: 'This opens WhatsApp with your order ready to send. Nothing is stored on this site.',
    errors: {
      name: 'Enter your full name.',
      card: 'Choose a card from the list.',
      phone: 'Enter a Polish number: 9 digits.',
      sold: 'This card is sold. Choose another card, or ask me for a similar one.',
    },
    summary: 'Your order',
    successTitle: 'Your order is ready',
    successLead: 'WhatsApp should be open with the message. Press send there, and I will reply with the price.',
    successFallback: 'WhatsApp did not open? Use the button below.',
    send: 'Open WhatsApp',
    callInstead: 'Call instead',
    reference: 'Reference',
    again: 'Send another order',
    messageTitle: 'New order',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Ask anything',
    lead: 'Prices, condition, delivery, or a card you cannot find. One number, answered by me.',
    phoneTitle: 'Call or write',
    phoneNote: 'Polish mobile. Calls, SMS and WhatsApp. I reply in Polish, English and Russian.',
    hoursTitle: 'When I answer',
    hours: 'Every day, 9:00 to 21:00 (CET). Messages after that wait until the morning.',
    locationTitle: 'Where the cards are',
    location: 'Warsaw, Poland. Pickup by arrangement. Tracked post across Poland and the EU.',
    faqTitle: 'Before you ask',
    faq: [
      { q: 'Why is there no price on the site?', a: 'Card prices move, and condition changes the number. I check the market and the exact copy, then give you one clear price.' },
      { q: 'How do I pay?', a: 'We agree on the price first. Then you get a bank transfer or a payment link, and the card ships after payment.' },
      { q: 'Can I see a photo of the card?', a: 'Yes. Ask about any card and I will send photos of the front, the back and any wear.' },
      { q: 'Do you buy cards?', a: 'Sometimes. Send a message with what you have, and I will tell you honestly.' },
    ],
  },
  footer: {
    tagline: 'A small card list from Warsaw. Prices on request, answers by phone.',
    shop: 'Shop',
    help: 'Help',
    about: 'About',
    orderLink: 'Order a card',
    contactLink: 'Contact',
    faq: 'Questions',
    delivery: 'Delivery',
    condition: 'Condition',
    rights: 'All rights reserved.',
    legal: 'Pokémon and all card names are trademarks of Nintendo, Creatures and GAME FREAK. This shop is independent and not affiliated with them.',
  },
  a11y: {
    switchLang: 'Switch language',
    skip: 'Skip to content',
  },
}

export type Copy = typeof en

const ru: Copy = {
  nav: {
    catalogue: 'Каталог',
    order: 'Заказ',
    contact: 'Контакты',
    ask: 'Спросить о карте',
    menu: 'Меню',
    close: 'Закрыть',
    topbar: 'Варшава, Польша · отправка по Европе',
  },
  common: {
    priceOnRequest: 'Цена по запросу',
    view: 'Смотреть карту',
    askPrice: 'Спросить цену',
    allCards: 'Все карты',
    card: 'карта',
    cards: 'карт',
    phone: 'Телефон',
    whatsapp: 'WhatsApp',
    call: 'Позвонить',
    sms: 'SMS',
    back: 'Назад в каталог',
    from: 'Из набора',
    cardNumber: 'Номер карты',
    set: 'Набор',
    year: 'Год',
    language: 'Язык',
    english: 'Английский',
    french: 'Французский',
    newerPrint: 'Новый дизайн',
    print: 'Тип',
    verify: 'Номер уточняется',
    inStock: 'В наличии',
    priceNote: 'На каждый вопрос о цене отвечаю лично. Отправьте имя и номер телефона, и я пришлю цену и фото именно этой карты.',
  },
  status: {
    available: 'В продаже',
    reserved: 'Забронирована',
    sold: 'Продана',
  },
  home: {
    eyebrow: 'Покемон-карты: промо и винтаж',
    titleA: 'Карты, которые',
    titleB: 'стоит хранить.',
    titleC: 'Цена по запросу.',
    lead: 'Небольшой каталог, собранный вручную: классика Base Set, современные хиты и промокарты McDonald’s. Выберите карту, отправьте данные, и я пришлю цену и фото того экземпляра, который вы получите.',
    cta: 'Смотреть каталог',
    ctaSecond: 'Спросить о карте',
    statCards: 'карт в списке',
    statYears: '1999–2024',
    statLang: 'Ответы на PL, EN, RU',
    heroTag: 'В подборке · Trainer Gallery',
    catalogueEyebrow: 'Список',
    catalogueTitle: 'Выберите карту',
    catalogueLead: 'На фото показан вариант карты. Спросите меня, и я пришлю фото точного экземпляра.',
    viewAll: 'Все 68 карт',
    stepsEyebrow: 'Как это работает',
    stepsTitle: 'Три шага, без аккаунта',
    steps: [
      { title: 'Выберите карту', body: 'Пролистайте список и откройте нужную карту. У каждой указан набор и номер.' },
      { title: 'Заполните форму', body: 'Имя, карта и польский номер телефона. Это займёт минуту.' },
      { title: 'Получите цену', body: 'Я позвоню или напишу в WhatsApp: цена, состояние и доставка.' },
    ],
    contactEyebrow: 'Вопросы',
    contactTitle: 'Один номер для всего',
    contactLead: 'Вопрос о цене, состоянии, доставке или карте, которой нет в списке, — звоните или напишите. Карты упаковываю я сам.',
  },
  catalogue: {
    eyebrow: 'Полный список',
    title: 'Каталог',
    lead: 'От Base Set до промо McDonald’s. Цены отправляю по запросу — спрашивайте о любой карте.',
    search: 'Поиск по названию или набору',
    filters: { all: 'Все', vintage: 'Винтаж', modern: 'Современные', promo: 'Промо', energy: 'Энергия' },
    empty: 'Ничего не найдено.',
    emptyHint: 'Очистите поиск или спросите меня — возможно, карта есть в коробке.',
    results: 'результатов',
  },
  detail: {
    specs: 'О карте',
    order: 'Заказать эту карту',
    ask: 'Спросить об этой карте',
    conditionTitle: 'Состояние',
    conditionBody: 'Состояние и фото точного экземпляра присылаю вместе с ценой. Спросите до покупки.',
    deliveryTitle: 'Доставка',
    deliveryBody: 'Отправка из Варшавы в топлоадере и пузырьковом конверте. Отслеживаемая почта по Польше и ЕС.',
    related: 'Ещё из списка',
    notFound: 'Этой карты нет в списке.',
    soldLead: 'Эта карта продана.',
    soldNote: 'Спросите о ней всё равно. Возможно, есть другой экземпляр или я могу поискать.',
    reserveNote: 'Карта забронирована. Спросите меня — она может снова появиться в продаже.',
  },
  order: {
    eyebrow: 'Заказ',
    title: 'Скажите, какую карту вы хотите',
    lead: 'Заполните форму. Сообщение придёт мне в WhatsApp, и я отвечу ценой, состоянием и итоговой суммой. Аккаунт не нужен, оплаты на сайте нет.',
    name: 'Имя и фамилия',
    namePlaceholder: 'Анна Ковальска',
    card: 'Нужная карта',
    cardPlaceholder: 'Выберите карту',
    phone: 'Польский номер телефона',
    phonePlaceholder: '512 345 678',
    phoneHint: '9 цифр. Префикс +48 добавится сам.',
    submit: 'Отправить заказ',
    note: 'Откроется WhatsApp с готовым заказом. На сайте ничего не сохраняется.',
    errors: {
      name: 'Введите имя и фамилию.',
      card: 'Выберите карту из списка.',
      phone: 'Введите польский номер: 9 цифр.',
      sold: 'Эта карта продана. Выберите другую или спросите похожую.',
    },
    summary: 'Ваш заказ',
    successTitle: 'Заказ готов',
    successLead: 'WhatsApp должен открыться с сообщением. Нажмите «Отправить» там, и я пришлю цену.',
    successFallback: 'WhatsApp не открылся? Нажмите кнопку ниже.',
    send: 'Открыть WhatsApp',
    callInstead: 'Позвонить',
    reference: 'Номер заказа',
    again: 'Отправить ещё заказ',
    messageTitle: 'Новый заказ',
  },
  contact: {
    eyebrow: 'Контакты',
    title: 'Спрашивайте',
    lead: 'Цены, состояние, доставка или карта, которой нет в списке. Один номер, отвечаю лично.',
    phoneTitle: 'Позвоните или напишите',
    phoneNote: 'Польский мобильный. Звонки, SMS и WhatsApp. Отвечаю на польском, английском и русском.',
    hoursTitle: 'Когда отвечаю',
    hours: 'Каждый день, 9:00–21:00 (CET). Ночные сообщения ждут до утра.',
    locationTitle: 'Где карты',
    location: 'Варшава, Польша. Самовывоз по договорённости. Отслеживаемая почта по Польше и ЕС.',
    faqTitle: 'Перед вопросом',
    faq: [
      { q: 'Почему на сайте нет цен?', a: 'Цены на карты меняются, а состояние сильно влияет на сумму. Я проверяю рынок и конкретный экземпляр, затем называю одну понятную цену.' },
      { q: 'Как оплатить?', a: 'Сначала договоримся о цене. Затем банковский перевод или ссылка на оплату, и карта уходит после оплаты.' },
      { q: 'Можно увидеть фото карты?', a: 'Да. Спросите о любой карте, и я пришлю фото лица, оборота и всех потёртостей.' },
      { q: 'Вы покупаете карты?', a: 'Иногда. Напишите, что у вас есть, и я честно скажу.' },
    ],
  },
  footer: {
    tagline: 'Небольшой список карт из Варшавы. Цены по запросу, ответы по телефону.',
    shop: 'Магазин',
    help: 'Помощь',
    about: 'О магазине',
    orderLink: 'Заказать карту',
    contactLink: 'Контакты',
    faq: 'Вопросы',
    delivery: 'Доставка',
    condition: 'Состояние',
    rights: 'Все права защищены.',
    legal: 'Pokémon и названия карт — товарные знаки Nintendo, Creatures и GAME FREAK. Магазин независимый и не связан с ними.',
  },
  a11y: {
    switchLang: 'Сменить язык',
    skip: 'Перейти к содержанию',
  },
}

const copy: Record<Lang, Copy> = { en, ru }

interface LangValue {
  lang: Lang
  setLang: (lang: Lang) => void
  t: Copy
  /** Card name and set in the current language. */
  cardName: (card: Card) => string
  cardSet: (card: Card) => string
  formatCard: (card: Card) => string
  price: string
}

const LangContext = createContext<LangValue | null>(null)

const STORAGE_KEY = 'lime-index-lang'

function readLang(): Lang {
  if (typeof window === 'undefined') return 'en'
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved === 'ru' || saved === 'en') return saved
  const browser = window.navigator.language.toLowerCase()
  return browser.startsWith('ru') ? 'ru' : 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readLang)

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    window.localStorage.setItem(STORAGE_KEY, next)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo<LangValue>(() => {
    const t = copy[lang]
    return {
      lang,
      setLang,
      t,
      price: t.common.priceOnRequest,
      cardName: (card) => (lang === 'ru' ? card.nameRu : card.name),
      cardSet: (card) => (lang === 'ru' ? card.setRu : card.set),
      formatCard: (card) => `${lang === 'ru' ? card.nameRu : card.name} · ${lang === 'ru' ? card.setRu : card.set} ${card.number}`,
    }
  }, [lang, setLang])

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const value = useContext(LangContext)
  if (!value) throw new Error('useLang must be used inside LanguageProvider')
  return value
}
