import React, { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/header/Header'
import Footer from './components/footer/Footer'
import PageTitle from './components/pagetitle/PageTitle'
import { useTranslation } from 'react-i18next'
const BlogPage = lazy(() => import('./pages/BlogPage'))
const ServicesPage = lazy(() => import('./pages/ServicesPage'))
const CareersPage = lazy(() => import('./pages/CareersPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const Contact = lazy(() => import('./pages/ContactPage'))
const HomePage = lazy(() => import('./pages/HomePage'))
const NotFound = lazy(() => import('./components/notfound/NotFoundPage'))
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'))
export default function App() {
  const { t } = useTranslation()
  return (
    <>
      <Header />
      <Suspense fallback={<> <div class="flex flex-col items-center justify-center mt-28 mb-28 ">
        <div class="h-12 w-12 animate-spin rounded-full mb-7 border-4 border-solid border-blue-500 border-t-transparent">
        </div>
        <span class="text-2xl  text-blue-600 ">{t("loading")}</span>
      </div>
      </>}></Suspense>
      <Routes>
        <Route path="/" element={<><PageTitle title={t("home")} /><HomePage /></>} />
        <Route path="/about" element={<><PageTitle title={t("about")} /><AboutPage /></>} />
        <Route path="/contact" element={<><PageTitle title={t("contact")} /><Contact /></>} />
        <Route path="/careers" element={<><PageTitle title={t("careers")} /><CareersPage /></>} />
        <Route path="/services" element={<><PageTitle title={t("services")} /><ServicesPage /></>} />
        <Route path="/privacy" element={<><PageTitle title={t("privacy")} /><PrivacyPage /></>} />
        <Route path='*' element={<> <PageTitle title={t("not_found")} /><NotFound /></>} />
        <Route path="/blog" element={<><PageTitle title={t("blog")} /><BlogPage /></>} />
      </Routes>
      <Footer />
    </>
  )
}
