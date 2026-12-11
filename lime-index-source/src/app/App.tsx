import { AnimatePresence, motion } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { InventoryProvider } from './lib/inventory'
import { LanguageProvider, useLang } from './lib/i18n'
import { Admin } from './pages/Admin'
import { CardPage } from './pages/CardPage'
import { Catalogue } from './pages/Catalogue'
import { Contact } from './pages/Contact'
import { Home } from './pages/Home'
import { Order } from './pages/Order'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])
  return null
}

function Title() {
  const { lang } = useLang()
  useEffect(() => {
    document.title =
      lang === 'ru'
        ? 'Lime Index — карты Pokémon, цена по запросу'
        : 'Lime Index — Pokémon cards, priced on request'
  }, [lang])
  return null
}

function Pages() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        key={location.pathname}
        id="top"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="min-h-[60vh]"
      >
        <Routes location={location}>
          <Route index element={<Home />} />
          <Route path="catalogue" element={<Catalogue />} />
          <Route path="card/:slug" element={<CardPage />} />
          <Route path="order" element={<Order />} />
          <Route path="contact" element={<Contact />} />
          <Route path="admin" element={<Admin />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

export function App() {
  return (
    <LanguageProvider>
      <InventoryProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Title />
          <Shell />
        </BrowserRouter>
      </InventoryProvider>
    </LanguageProvider>
  )
}

function Shell() {
  const { pathname } = useLocation()
  const editor = pathname.startsWith('/admin')
  return (
    <>
      {!editor && <Nav />}
      <Pages />
      {!editor && <Footer />}
    </>
  )
}
