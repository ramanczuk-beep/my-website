import type { Card } from '../data/cards'
import type { Lang } from './i18n'

export const PHONE = '+48 789 888 174'
export const PHONE_DIGITS = '48789888174'
export const PHONE_TEL = `+${PHONE_DIGITS}`

/** Accepts 9 Polish digits, with or without a +48 prefix and separators. */
export function normalizePolish(input: string): string | null {
  const digits = input.replace(/\D/g, '')
  const local = digits.length === 11 && digits.startsWith('48') ? digits.slice(2) : digits
  return /^[1-9]\d{8}$/.test(local) ? local : null
}

export const waLink = (text: string) => `https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent(text)}`
export const telLink = `tel:${PHONE_TEL}`
export const smsLink = (text: string) => `sms:${PHONE_TEL}?body=${encodeURIComponent(text)}`

export interface OrderInput {
  name: string
  card: Card
  phone: string
  lang: Lang
}

export function orderMessage({ name, card, phone, lang }: OrderInput) {
  const cardLine = `${card.name} — ${card.set} ${card.number}`
  if (lang === 'ru') {
    return [
      `Здравствуйте! Хочу заказать карту.`,
      ``,
      `Карта: ${cardLine}`,
      `Имя: ${name}`,
      `Телефон: +48 ${phone}`,
      ``,
      `Пришлите, пожалуйста, цену и условия доставки.`,
    ].join('\n')
  }
  return [
    `Hello! I would like to order a card.`,
    ``,
    `Card: ${cardLine}`,
    `Name: ${name}`,
    `Phone: +48 ${phone}`,
    ``,
    `Please send me the price and the delivery details.`,
  ].join('\n')
}

export function questionMessage(card: Card, lang: Lang) {
  const cardLine = `${card.name} — ${card.set} ${card.number}`
  if (lang === 'ru') return `Здравствуйте! Вопрос по карте: ${cardLine}. Подскажите, пожалуйста, цену и состояние.`
  return `Hello! I have a question about this card: ${cardLine}. Could you tell me the price and the condition?`
}

export function generalQuestion(lang: Lang) {
  return lang === 'ru'
    ? 'Здравствуйте! У меня вопрос о картах из каталога.'
    : 'Hello! I have a question about the cards in your catalogue.'
}

export function orderReference() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5)
  return `LI-${stamp}`
}
