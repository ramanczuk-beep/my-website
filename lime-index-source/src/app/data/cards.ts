// The catalogue. Slugs match the image files in public/images/cards.
// Prices are not shown by design — every price is confirmed by the seller.

export type Group = 'vintage' | 'modern' | 'promo' | 'energy'

export interface Card {
  slug: string
  name: string
  nameRu: string
  set: string
  setRu: string
  number: string
  year: number
  group: Group
  image: string
  /** Language of the printed card, when it is not English. */
  lang?: 'fr'
  /** A newer print of an older card. */
  variant?: 'new'
  /** The number still needs a check. */
  verify?: boolean
}

export const cards: Card[] = [
  { slug: 'abra-base1-43', name: 'Abra', nameRu: 'Абра', set: 'Base Set', setRu: 'Базовый набор', number: '43/102', year: 1999, group: 'vintage', image: '/images/cards/abra-base1-43.webp' },
  { slug: 'bellsprout-base4-66', name: 'Bellsprout', nameRu: 'Беллспраут', set: 'Base Set 2', setRu: 'Базовый набор 2', number: '66/130', year: 2000, group: 'vintage', image: '/images/cards/bellsprout-base4-66.webp' },
  { slug: 'bulbasaur-base1-44', name: 'Bulbasaur', nameRu: 'Бульбазавр', set: 'Base Set', setRu: 'Базовый набор', number: '44/102', year: 1999, group: 'vintage', image: '/images/cards/bulbasaur-base1-44.webp' },
  { slug: 'caterpie-base1-45', name: 'Caterpie', nameRu: 'Катерпи', set: 'Base Set', setRu: 'Базовый набор', number: '45/102', year: 1999, group: 'vintage', image: '/images/cards/caterpie-base1-45.webp' },
  { slug: 'chansey-base4-3', name: 'Chansey', nameRu: 'Ченси', set: 'Base Set 2', setRu: 'Базовый набор 2', number: '3/130', year: 2000, group: 'vintage', image: '/images/cards/chansey-base4-3.webp' },
  { slug: 'charmeleon-base1-24', name: 'Charmeleon', nameRu: 'Чармелеон', set: 'Base Set', setRu: 'Базовый набор', number: '24/102', year: 1999, group: 'vintage', image: '/images/cards/charmeleon-base1-24.webp' },
  { slug: 'cubone-base4-70', name: 'Cubone', nameRu: 'Кьюбон', set: 'Base Set 2', setRu: 'Базовый набор 2', number: '70/130', year: 2000, group: 'vintage', image: '/images/cards/cubone-base4-70.webp' },
  { slug: 'dewgong-base1-25', name: 'Dewgong', nameRu: 'Дьюгонг', set: 'Base Set', setRu: 'Базовый набор', number: '25/102', year: 1999, group: 'vintage', image: '/images/cards/dewgong-base1-25.webp' },
  { slug: 'doduo-base1-48', name: 'Doduo', nameRu: 'Додуо', set: 'Base Set', setRu: 'Базовый набор', number: '48/102', year: 1999, group: 'vintage', image: '/images/cards/doduo-base1-48.webp' },
  { slug: 'dragapult-mcd24-6', name: 'Dragapult', nameRu: 'Драпалт', set: "McDonald's 2024", setRu: 'Макдоналдс 2024', number: '6/15', year: 2024, group: 'promo', image: '/images/cards/dragapult-mcd24-6.webp' },
  { slug: 'dratini-base1-26', name: 'Dratini', nameRu: 'Дратини', set: 'Base Set', setRu: 'Базовый набор', number: '26/102', year: 1999, group: 'vintage', image: '/images/cards/dratini-base1-26.webp' },
  { slug: 'drowzee-base1-49', name: 'Drowzee', nameRu: 'Драузи', set: 'Base Set', setRu: 'Базовый набор', number: '49/102', year: 1999, group: 'vintage', image: '/images/cards/drowzee-base1-49.webp' },
  { slug: 'farfetch-d-base1-27', name: "Farfetch'd", nameRu: 'Фарфетчд', set: 'Base Set', setRu: 'Базовый набор', number: '27/102', year: 1999, group: 'vintage', image: '/images/cards/farfetch-d-base1-27.webp' },
  { slug: 'flaaffy-mcd22-9', name: 'Flaaffy', nameRu: 'Флаффи', set: "McDonald's 2022", setRu: 'Макдоналдс 2022', number: '9/15', year: 2022, group: 'promo', image: '/images/cards/flaaffy-mcd22-9.webp' },
  { slug: 'fraxure-swsh9-111', name: 'Fraxure', nameRu: 'Фраксюр', set: 'Brilliant Stars', setRu: 'Сияющие звёзды', number: '111/172', year: 2022, group: 'modern', image: '/images/cards/fraxure-swsh9-111.webp' },
  { slug: 'gardevoir-swsh12tg-tg05', name: 'Gardevoir', nameRu: 'Гардевуар', set: 'Silver Tempest TG', setRu: 'Серебряная буря TG', number: 'TG05/30', year: 2022, group: 'modern', image: '/images/cards/gardevoir-swsh12tg-tg05.webp' },
  { slug: 'gastly-base1-50', name: 'Gastly', nameRu: 'Гастли', set: 'Base Set', setRu: 'Базовый набор', number: '50/102', year: 1999, group: 'vintage', image: '/images/cards/gastly-base1-50.webp' },
  { slug: 'goldeen-base4-76', name: 'Goldeen', nameRu: 'Голдин', set: 'Base Set 2', setRu: 'Базовый набор 2', number: '76/130', year: 2000, group: 'vintage', image: '/images/cards/goldeen-base4-76.webp' },
  { slug: 'goodra-swsh8-197', name: 'Goodra', nameRu: 'Гудра', set: 'Fusion Strike', setRu: 'Слияние ударов', number: '197/264', year: 2021, group: 'modern', image: '/images/cards/goodra-swsh8-197.webp' },
  { slug: 'goomy-sm6-91', name: 'Goomy', nameRu: 'Гуми', set: 'Forbidden Light', setRu: 'Запретный свет', number: '91/131', year: 2018, group: 'modern', image: '/images/cards/goomy-sm6-91.webp' },
  { slug: 'grimer-base3-48', name: 'Grimer', nameRu: 'Граймер', set: 'Fossil', setRu: 'Окаменелости', number: '48/62', year: 1999, group: 'vintage', image: '/images/cards/grimer-base3-48.webp' },
  { slug: 'haunter-base1-29', name: 'Haunter', nameRu: 'Хонтер', set: 'Base Set', setRu: 'Базовый набор', number: '29/102', year: 1999, group: 'vintage', image: '/images/cards/haunter-base1-29.webp' },
  { slug: 'heracross-swsh6-6', name: 'Heracross', nameRu: 'Геракросс', set: 'Chilling Reign', setRu: 'Ледяное правление', number: '6/198', year: 2021, group: 'modern', image: '/images/cards/heracross-swsh6-6.webp' },
  { slug: 'hisuian-basculin-swsh10-44', name: 'Hisuian Basculin', nameRu: 'Хисуйский Баскулин', set: 'Astral Radiance', setRu: 'Астральное сияние', number: '44/189', year: 2022, group: 'modern', image: '/images/cards/hisuian-basculin-swsh10-44.webp' },
  { slug: 'horsea-base3-49', name: 'Horsea', nameRu: 'Хорси', set: 'Fossil', setRu: 'Окаменелости', number: '49/62', year: 1999, group: 'vintage', image: '/images/cards/horsea-base3-49.webp' },
  { slug: 'krabby-base3-51', name: 'Krabby', nameRu: 'Крабби', set: 'Fossil', setRu: 'Окаменелости', number: '51/62', year: 1999, group: 'vintage', image: '/images/cards/krabby-base3-51.webp' },
  { slug: 'ledyba-mcd22-1', name: 'Ledyba', nameRu: 'Ледиба', set: "McDonald's 2022", setRu: 'Макдоналдс 2022', number: '1/15', year: 2022, group: 'promo', image: '/images/cards/ledyba-mcd22-1.webp' },
  { slug: 'machoke-base1-34', name: 'Machoke', nameRu: 'Мачок', set: 'Base Set', setRu: 'Базовый набор', number: '34/102', year: 1999, group: 'vintage', image: '/images/cards/machoke-base1-34.webp' },
  { slug: 'machoke-swsh11-87', name: 'Machoke', nameRu: 'Мачок', set: 'Lost Origin', setRu: 'Потерянное происхождение', number: '87/196', year: 2022, group: 'modern', image: '/images/cards/machoke-swsh11-87.webp' },
  { slug: 'machop-base1-52', name: 'Machop', nameRu: 'Мачоп', set: 'Base Set', setRu: 'Базовый набор', number: '52/102', year: 1999, group: 'vintage', image: '/images/cards/machop-base1-52.webp' },
  { slug: 'magikarp-base1-35', name: 'Magikarp', nameRu: 'Меджикарп', set: 'Base Set', setRu: 'Базовый набор', number: '35/102', year: 1999, group: 'vintage', image: '/images/cards/magikarp-base1-35.webp' },
  { slug: 'magnemite-base1-53', name: 'Magnemite', nameRu: 'Магнемайт', set: 'Base Set', setRu: 'Базовый набор', number: '53/102', year: 1999, group: 'vintage', image: '/images/cards/magnemite-base1-53.webp' },
  { slug: 'galarian-meowth-swsh4-112', name: 'Galarian Meowth', nameRu: 'Галарийский Мяут', set: 'Vivid Voltage', setRu: 'Яркое напряжение', number: '112/185', year: 2020, group: 'modern', image: '/images/cards/galarian-meowth-swsh4-112.webp', lang: 'fr' },
  { slug: 'nidoran-f-base1-55', name: 'Nidoran ♀', nameRu: 'Нидоран ♀', set: 'Base Set', setRu: 'Базовый набор', number: '55/102', year: 1999, group: 'vintage', image: '/images/cards/nidoran-f-base1-55.webp' },
  { slug: 'onix-base1-56', name: 'Onix', nameRu: 'Оникс', set: 'Base Set', setRu: 'Базовый набор', number: '56/102', year: 1999, group: 'vintage', image: '/images/cards/onix-base1-56.webp' },
  { slug: 'persian-base2-42', name: 'Persian', nameRu: 'Персиан', set: 'Jungle', setRu: 'Джунгли', number: '42/64', year: 1999, group: 'vintage', image: '/images/cards/persian-base2-42.webp' },
  { slug: 'pikachu-base1-58', name: 'Pikachu', nameRu: 'Пикачу', set: 'Base Set', setRu: 'Базовый набор', number: '58/102', year: 1999, group: 'vintage', image: '/images/cards/pikachu-base1-58.webp' },
  { slug: 'poliwag-base1-59', name: 'Poliwag', nameRu: 'Поливаг', set: 'Base Set', setRu: 'Базовый набор', number: '59/102', year: 1999, group: 'vintage', image: '/images/cards/poliwag-base1-59.webp' },
  { slug: 'ponyta-base1-60', name: 'Ponyta', nameRu: 'Понита', set: 'Base Set', setRu: 'Базовый набор', number: '60/102', year: 1999, group: 'vintage', image: '/images/cards/ponyta-base1-60.webp' },
  { slug: 'quagsire-mcd24-7', name: 'Quagsire', nameRu: 'Квагсайр', set: "McDonald's 2024", setRu: 'Макдоналдс 2024', number: '7/15', year: 2024, group: 'promo', image: '/images/cards/quagsire-mcd24-7.webp' },
  { slug: 'raichu-base1-14', name: 'Raichu', nameRu: 'Райчу', set: 'Base Set', setRu: 'Базовый набор', number: '14/102', year: 1999, group: 'vintage', image: '/images/cards/raichu-base1-14.webp', verify: true },
  { slug: 'rattata-base1-61', name: 'Rattata', nameRu: 'Раттата', set: 'Base Set', setRu: 'Базовый набор', number: '61/102', year: 1999, group: 'vintage', image: '/images/cards/rattata-base1-61.webp' },
  { slug: 'rayquaza-mcd24-14', name: 'Rayquaza', nameRu: 'Райкваза', set: "McDonald's 2024", setRu: 'Макдоналдс 2024', number: '14/15', year: 2024, group: 'promo', image: '/images/cards/rayquaza-mcd24-14.webp' },
  { slug: 'rhyhorn-base2-61', name: 'Rhyhorn', nameRu: 'Райхорн', set: 'Jungle', setRu: 'Джунгли', number: '61/64', year: 1999, group: 'vintage', image: '/images/cards/rhyhorn-base2-61.webp' },
  { slug: 'rowlet-mcd21-7', name: 'Rowlet', nameRu: 'Роулет', set: "McDonald's 2021", setRu: 'Макдоналдс 2021', number: '7/25', year: 2021, group: 'promo', image: '/images/cards/rowlet-mcd21-7.webp' },
  { slug: 'snover-sm6-3', name: 'Snover', nameRu: 'Сновер', set: 'Forbidden Light', setRu: 'Запретный свет', number: '3/131', year: 2018, group: 'modern', image: '/images/cards/snover-sm6-3.webp' },
  { slug: 'sobble-mcd21-24', name: 'Sobble', nameRu: 'Соббл', set: "McDonald's 2021", setRu: 'Макдоналдс 2021', number: '24/25', year: 2021, group: 'promo', image: '/images/cards/sobble-mcd21-24.webp' },
  { slug: 'spearow-base2-62', name: 'Spearow', nameRu: 'Спироу', set: 'Jungle', setRu: 'Джунгли', number: '62/64', year: 1999, group: 'vintage', image: '/images/cards/spearow-base2-62.webp' },
  { slug: 'starmie-base1-64', name: 'Starmie', nameRu: 'Старми', set: 'Base Set', setRu: 'Базовый набор', number: '64/102', year: 1999, group: 'vintage', image: '/images/cards/starmie-base1-64.webp' },
  { slug: 'vaporeon-base2-28', name: 'Vaporeon', nameRu: 'Вапорион', set: 'Jungle', setRu: 'Джунгли', number: '28/64', year: 1999, group: 'vintage', image: '/images/cards/vaporeon-base2-28.webp' },
  { slug: 'voltorb-base4-98', name: 'Voltorb', nameRu: 'Волторб', set: 'Base Set 2', setRu: 'Базовый набор 2', number: '98/130', year: 2000, group: 'vintage', image: '/images/cards/voltorb-base4-98.webp' },
  { slug: 'wartortle-base4-63', name: 'Wartortle', nameRu: 'Вартортл', set: 'Base Set 2', setRu: 'Базовый набор 2', number: '63/130', year: 2000, group: 'vintage', image: '/images/cards/wartortle-base4-63.webp' },
  { slug: 'weedle-base1-69', name: 'Weedle', nameRu: 'Видл', set: 'Base Set', setRu: 'Базовый набор', number: '69/102', year: 1999, group: 'vintage', image: '/images/cards/weedle-base1-69.webp' },
  { slug: 'zubat-base5-70', name: 'Zubat', nameRu: 'Зубат', set: 'Team Rocket', setRu: 'Команда Рокет', number: '70/82', year: 2000, group: 'vintage', image: '/images/cards/zubat-base5-70.webp' },
  { slug: 'fighting-energy-base1-97', name: 'Fighting Energy', nameRu: 'Энергия Борьбы', set: 'Base Set', setRu: 'Базовый набор', number: '97/102', year: 1999, group: 'energy', image: '/images/cards/fighting-energy-base1-97.webp' },
  { slug: 'fighting-energy-sve-6', name: 'Fighting Energy', nameRu: 'Энергия Борьбы', set: 'Scarlet & Violet Energy', setRu: 'Энергия Scarlet & Violet', number: '', year: 2023, group: 'energy', image: '/images/cards/fighting-energy-sve-6.webp', variant: 'new' },
  { slug: 'fire-energy-base4-126', name: 'Fire Energy', nameRu: 'Энергия Огня', set: 'Base Set 2', setRu: 'Базовый набор 2', number: '126/130', year: 2000, group: 'energy', image: '/images/cards/fire-energy-base4-126.webp' },
  { slug: 'fire-energy-base1-98', name: 'Fire Energy', nameRu: 'Энергия Огня', set: 'Base Set', setRu: 'Базовый набор', number: '98/102', year: 1999, group: 'energy', image: '/images/cards/fire-energy-base1-98.webp' },
  { slug: 'fire-energy-sve-2', name: 'Fire Energy', nameRu: 'Энергия Огня', set: 'Scarlet & Violet Energy', setRu: 'Энергия Scarlet & Violet', number: '', year: 2023, group: 'energy', image: '/images/cards/fire-energy-sve-2.webp', variant: 'new' },
  { slug: 'grass-energy-base1-99', name: 'Grass Energy', nameRu: 'Энергия Травы', set: 'Base Set', setRu: 'Базовый набор', number: '99/102', year: 1999, group: 'energy', image: '/images/cards/grass-energy-base1-99.webp' },
  { slug: 'lightning-energy-base1-100', name: 'Lightning Energy', nameRu: 'Энергия Молнии', set: 'Base Set', setRu: 'Базовый набор', number: '100/102', year: 1999, group: 'energy', image: '/images/cards/lightning-energy-base1-100.webp' },
  { slug: 'lightning-energy-sve-4', name: 'Lightning Energy', nameRu: 'Энергия Молнии', set: 'Scarlet & Violet Energy', setRu: 'Энергия Scarlet & Violet', number: '', year: 2023, group: 'energy', image: '/images/cards/lightning-energy-sve-4.webp', variant: 'new' },
  { slug: 'psychic-energy-base1-101', name: 'Psychic Energy', nameRu: 'Энергия Психики', set: 'Base Set', setRu: 'Базовый набор', number: '101/102', year: 1999, group: 'energy', image: '/images/cards/psychic-energy-base1-101.webp' },
  { slug: 'psychic-energy-base4-129', name: 'Psychic Energy', nameRu: 'Энергия Психики', set: 'Base Set 2', setRu: 'Базовый набор 2', number: '129/130', year: 2000, group: 'energy', image: '/images/cards/psychic-energy-base4-129.webp' },
  { slug: 'psychic-energy-sve-5', name: 'Psychic Energy', nameRu: 'Энергия Психики', set: 'Scarlet & Violet Energy', setRu: 'Энергия Scarlet & Violet', number: '', year: 2023, group: 'energy', image: '/images/cards/psychic-energy-sve-5.webp', variant: 'new' },
  { slug: 'water-energy-base1-102', name: 'Water Energy', nameRu: 'Энергия Воды', set: 'Base Set', setRu: 'Базовый набор', number: '102/102', year: 1999, group: 'energy', image: '/images/cards/water-energy-base1-102.webp' },
  { slug: 'water-energy-base4-130', name: 'Water Energy', nameRu: 'Энергия Воды', set: 'Base Set 2', setRu: 'Базовый набор 2', number: '130/130', year: 2000, group: 'energy', image: '/images/cards/water-energy-base4-130.webp' },
  { slug: 'water-energy-sve-3', name: 'Water Energy', nameRu: 'Энергия Воды', set: 'Scarlet & Violet Energy', setRu: 'Энергия Scarlet & Violet', number: '', year: 2023, group: 'energy', image: '/images/cards/water-energy-sve-3.webp', variant: 'new' },
]

export const bySlug = (slug: string) => cards.find((c) => c.slug === slug)

export const totalCards = cards.length

export const series = ['Base Set', 'Base Set 2', 'Jungle', 'Fossil', 'Team Rocket', "McDonald's 2021", "McDonald's 2022", "McDonald's 2024", 'Forbidden Light', 'Vivid Voltage', 'Chilling Reign', 'Fusion Strike', 'Brilliant Stars', 'Astral Radiance', 'Lost Origin', 'Silver Tempest TG', 'Scarlet & Violet Energy']

export const featured = [
  'gardevoir-swsh12tg-tg05',
  'rayquaza-mcd24-14',
  'chansey-base4-3',
  'vaporeon-base2-28',
  'goodra-swsh8-197',
  'pikachu-base1-58',
  'raichu-base1-14',
  'heracross-swsh6-6',
]
  .map(bySlug)
  .filter((c): c is Card => Boolean(c))

export const PHONE = '+48 789 888 174'
export const PHONE_DIGITS = '48789888174'
