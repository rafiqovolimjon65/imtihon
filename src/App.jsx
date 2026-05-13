import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import NewThisWeek from './components/sections/NewThisWeek'
import XIVCollections from './components/sections/XIVCollections'
import OurApproach from './components/sections/OurApproach'
import Footer from './components/sections/Footer'
import Products from './components/sections/Products'

function MainPage() {
  return (
    <>
      <Hero />
      <NewThisWeek />
      <XIVCollections />
      <OurApproach />
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <div className="bg-[#f4f4f4] min-h-screen">
      <Header />
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product" element={<Products />} />
      </Routes>
    </div>
  )
}
