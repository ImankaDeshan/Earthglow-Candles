import Navbar from './components/elements/Navbar.jsx'
import Hero from './components/Pages/Home/Hero.jsx'
import ProductsPreview from './components/Pages/Home/Productspreview.jsx'
import FragrancePreview from './components/Pages/Home/Fragrancepreview.jsx'
import Footer from './components/elements/Footer.jsx'

import ProductsPage from './components/Pages/Productspage.jsx'
import CategoriesPage from './components/Pages/Home/Categoriespage.jsx'
import FragrancesPage from './components/Pages/Fragrancespage.jsx'
import ContactPage from './components/Pages/Contactpage.jsx'
import AboutPage from './components/Pages/Aboutpage.jsx'
import FaqPage from './components/Pages/Faqpage.jsx'
import AdminLayout from './components/admin/Adminlayout.jsx'
import Dashboard from './components/admin/pages/Dashboard.jsx'
import AdminProductsPage from './components/admin/pages/Products.jsx'
import AdminFragrancesPage from './components/admin/pages/Fragrances.jsx'
import AuthModal from './components/elements/AuthModal.jsx'

import { Routes, Route, useNavigate, useLocation, Outlet } from 'react-router-dom'
import { useEffect, useState } from 'react'

import './App.css'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Home({ onExploreProducts, onViewAll, onExploreMore }) {
  return (
    <>
      <Hero />
      <CategoriesPage onExploreProducts={onExploreProducts} />
      <ProductsPreview onViewAll={onViewAll} />
      <FragrancePreview onExploreMore={onExploreMore} />
    </>
  )
}

function PublicLayout() {
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  return (
    <>
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />
      <Outlet />
      <Footer />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </>
  )
}

function App() {
  const navigate = useNavigate()

  return (
    <div className="page">
      <ScrollToTop />

      <Routes>
        {/* Public site layout wrapper */}
        <Route element={<PublicLayout />}>
          <Route
            path="/"
            element={
              <Home
                onExploreProducts={() => navigate('/products')}
                onViewAll={() => navigate('/products')}
                onExploreMore={() => navigate('/fragrances')}
              />
            }
          />
          <Route
            path="/products"
            element={<ProductsPage onBack={() => navigate('/')} />}
          />
          <Route
            path="/fragrances"
            element={
              <FragrancesPage
                onBack={() => navigate('/')}
                onShopCandles={() => navigate('/products')}
              />
            }
          />
          <Route
            path="/contact"
            element={<ContactPage onBack={() => navigate('/')} />}
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/faq" element={<FaqPage />} />
        </Route>

        {/* Standalone Admin Panel Layout */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="catalog/products" element={<AdminProductsPage />} />
          <Route path="catalog/fragrances" element={<AdminFragrancesPage />} />
        </Route>
      </Routes>
    </div>
  )
}


export default App