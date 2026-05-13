import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import oka from '../assets/Rectangle 12.png'
import bratan from '../assets/Rectangle 18.png'

const pages = ['/', '/product', '/checkout']

export default function Hero() {
  const [current, setCurrent] = useState(-1)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const idx = pages.indexOf(location.pathname)
    setCurrent(idx !== -1 ? idx : 0)
  }, [location.pathname])

  const goTo = (index) => {
    const next = Math.max(0, Math.min(pages.length - 1, index))
    setCurrent(next)
    navigate(pages[next])
  }

  return (
    <main className="bg-[#f4f4f4] flex flex-col px-10 pt-[78px] pb-8 w-full gap-1">
      <a href="/men" className="text-black font-medium">MEN</a>
      <a href="/women" className="text-black font-medium">WOMEN</a>
      <a href="/kids" className="text-black font-medium">KIDS</a>

      <div className="flex items-center bg-[#e0e0e0] rounded-md px-4 mt-4 w-[367px] h-[50px]">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-black mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
        </svg>
        <input type="text" placeholder="Search" className="bg-transparent outline-none text-black placeholder-black text-sm" />
      </div>

      <div className="flex gap-16 mt-8 pt-[70px]">
        <div>
          <h1 className="text-7xl font-extrabold">New <br />Collection</h1>
          <p className="text-2xl font-normal mt-4">Summer <br /> 2024</p>

          <div className="flex items-center gap-3 mt-[100px]">
            <button onClick={() => navigate('/products')} className="flex items-center justify-between w-[265px] h-[40px] border border-gray-400 px-4 text-sm text-gray-700 bg-[#e8e8e8]">
              Go To Shop
              <span className="ml-8">&#8594;</span>
            </button>
            <button onClick={() => navigate('/')} className="w-[40px] h-[40px] border border-gray-400 flex items-center justify-center text-gray-600 bg-[#e8e8e8]" aria-label="Previous">&#8249;</button>
            <button onClick={() => navigate('/products')} className="w-[40px] h-[40px] border border-gray-400 flex items-center justify-center text-gray-600 bg-[#e8e8e8]" aria-label="Next">&#8250;</button>
          </div>
        </div>

        <div className="flex gap-[41px]">
          <img src={oka} alt="" />
          <img src={bratan} alt="" />
        </div>
      </div>
    </main>
  )
}
