import { useState } from 'react'
import img1 from '../../assets/Rectangle 12.png'
import img2 from '../../assets/Rectangle 18 (1).png'
import img3 from '../../assets/Rectangle 17.png'
import img4 from '../../assets/Rectangle 14.png'
import img5 from '../../assets/Rectangle 16.png'
import img6 from '../../assets/Group 64.png'
import img7 from '../../assets/Group 65.png'

const products = [
  { id: 1, img: img1, name: 'Basic Slim Fit T-Shirt', price: 199, category: 'Cotton T-Shirt', colors: ['#e5e7eb', '#374151'] },
  { id: 2, img: img2, name: 'Basic Heavy Weight T-Shirt', price: 199, category: 'Crownook T-Shirt', colors: ['#1f2937', '#6b7280'] },
  { id: 3, img: img3, name: 'Full Sleeve Zipper', price: 199, category: 'Cotton T-Shirt', colors: ['#d1d5db', '#92400e'] },
  { id: 4, img: img4, name: 'Faded Hem Graphic Tee', price: 180, category: 'Cotton T-Shirt', colors: ['#78716c', '#e5e7eb'] },
  { id: 5, img: img5, name: 'Slim Straight Fit Jeans', price: 180, category: 'Jeans', colors: ['#93c5fd', '#1e3a5f'] },
  { id: 6, img: img6, name: 'Abstract Print Shirt', price: 99, category: 'Shirts', colors: ['#d1fae5', '#065f46'] },
]

const sizes = ['XS', 'S', 'M', 'L', 'XL', '2X']
const tabs1 = ['NEW', 'SHIRTS', 'POLO SHIRTS', 'SHORTS', 'SUITS']
const tabs2 = ['BEST SELLERS', 'T-SHIRTS', 'JEANS', 'JACKETS', 'COATS']
const sideFilters = ['Category', 'Colors', 'Price Range', 'Collections', 'Tags', 'Ratings']
const detailColorImgs = [
  { color: '#d1d5db', img: img2 },
  { color: '#6ee7b7', img: img3 },
  { color: '#93c5fd', img: img4 },
  { color: '#fca5a5', img: img6 },
  { color: '#1f2937', img: img7 },
]
const thumbs = [img2, img4, img6, img7, img5]

export default function Products() {
  const [activeTab, setActiveTab] = useState('NEW')
  const [selectedSize, setSelectedSize] = useState(null)
  const [availability, setAvailability] = useState(false)
  const [outOfStock, setOutOfStock] = useState(false)
  const [selected, setSelected] = useState(null)
  const [mainImg, setMainImg] = useState(img2)
  const [detailSize, setDetailSize] = useState(null)
  const [detailColor, setDetailColor] = useState(null)
  const [step, setStep] = useState('list')
  const [cartItems, setCartItems] = useState([])

  const handleSelect = (p) => {
    setSelected(p)
    setMainImg(p.img)
    setDetailSize(null)
    setDetailColor(null)
    setStep('detail')
  }

  const total = cartItems.reduce((s, i) => s + i.price, 0)

  if (step === 'detail' && selected) {
    return (
      <section className="bg-[#f4f4f4] min-h-screen px-16 py-8">
        <button onClick={() => { setStep('list'); setSelected(null) }}
          className="flex items-center gap-2 text-xs text-gray-500 mb-8">
          &#8592;&#8212;
        </button>
        <div className="flex gap-6 items-start justify-center">
          <div className="w-[367px] h-[438px] bg-white flex-shrink-0 overflow-hidden">
            <img src={mainImg} alt="product" className="w-full h-full object-cover object-top" />
          </div>
          <div className="flex flex-col gap-2 flex-shrink-0">
            {thumbs.map((t, i) => (
              <div key={i} onClick={() => setMainImg(t)}
                className={`w-[64px] h-[72px] bg-white cursor-pointer overflow-hidden border-2 ${mainImg === t ? 'border-black' : 'border-transparent'}`}>
                <img src={t} alt="" className="w-full h-full object-cover object-top" />
              </div>
            ))}
          </div>
          <div className="w-[260px] bg-white p-5 flex flex-col gap-4 flex-shrink-0 relative">
            <button onClick={() => { setStep('list'); setSelected(null) }}
              className="absolute top-3 right-3 text-gray-300 text-xs">✕</button>
            <div>
              <h2 className="text-sm font-bold uppercase">{selected.name}</h2>
              <p className="text-lg font-semibold mt-1">${selected.price}</p>
              <p className="text-[10px] text-gray-400">MRP Incl. of all taxes</p>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">Relaxed-fit shirt. Camp collar and short sleeves. Button-up front.</p>
            <div>
              <p className="text-xs text-gray-500 mb-2">Color</p>
              <div className="flex gap-2">
                {detailColorImgs.map((c, i) => (
                  <button key={i} onClick={() => { setDetailColor(c.color); setMainImg(c.img) }}
                    style={{ backgroundColor: c.color }}
                    className={`w-7 h-7 border-2 ${detailColor === c.color ? 'border-black' : 'border-transparent'}`} />
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-2">Size</p>
              <div className="flex gap-1 flex-wrap">
                {sizes.map(s => (
                  <button key={s} onClick={() => setDetailSize(s)}
                    className={`w-9 h-9 border text-xs ${detailSize === s ? 'bg-black text-white border-black' : 'border-gray-300 bg-white'}`}>
                    {s}
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-gray-400 mt-2">FIND YOUR SIZE | MEASUREMENT GUIDE</p>
            </div>
            <button onClick={() => {
              setCartItems([{ img: mainImg, name: selected.name, size: detailSize || 'M', price: selected.price }])
              setStep('checkout')
            }} className="w-full h-[44px] bg-[#e8e8e8] border border-gray-200 text-sm font-medium hover:bg-black hover:text-white transition-colors">
              ADD
            </button>
          </div>
        </div>
      </section>
    )
  }

  if (step === 'checkout') {
    return (
      <section className="bg-[#f4f4f4] min-h-screen px-10 py-8 flex gap-10">
        <div className="flex-1 flex flex-col gap-5">
          <button onClick={() => setStep('detail')} className="flex items-center gap-2 text-xs text-gray-500 w-fit">
            &#8592;&#8212;
          </button>
          <h1 className="text-2xl font-black uppercase">CHECKOUT</h1>
          <div className="flex gap-6 text-xs border-b border-gray-200 pb-2">
            <span className="font-bold text-black border-b-2 border-black pb-1">INFORMATION</span>
            <span className="text-gray-400">SHIPPING</span>
            <span className="text-gray-400">PAYMENT</span>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-xs font-bold uppercase">Contact Info</p>
            <input placeholder="Email" className="border border-gray-300 bg-white h-[40px] px-3 text-xs outline-none" />
            <input placeholder="Phone" className="border border-gray-300 bg-white h-[40px] px-3 text-xs outline-none" />
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-xs font-bold uppercase">Shipping Address</p>
            <div className="flex gap-3">
              <input placeholder="First Name" className="border border-gray-300 bg-white h-[40px] px-3 text-xs outline-none flex-1" />
              <input placeholder="Last Name" className="border border-gray-300 bg-white h-[40px] px-3 text-xs outline-none flex-1" />
            </div>
            <div className="relative">
              <select className="border border-gray-300 bg-white h-[40px] px-3 text-xs outline-none w-full appearance-none">
                <option value="">Country</option>
                <option>Uzbekistan</option>
                <option>USA</option>
                <option>Germany</option>
              </select>
              <span className="absolute right-3 top-3 text-gray-400 text-xs">&#8964;</span>
            </div>
            <input placeholder="State / Region" className="border border-gray-300 bg-white h-[40px] px-3 text-xs outline-none" />
            <input placeholder="Address" className="border border-gray-300 bg-white h-[40px] px-3 text-xs outline-none" />
            <div className="flex gap-3">
              <input placeholder="City" className="border border-gray-300 bg-white h-[40px] px-3 text-xs outline-none flex-1" />
              <input placeholder="Postal Code" className="border border-gray-300 bg-white h-[40px] px-3 text-xs outline-none flex-1" />
            </div>
          </div>
          <button onClick={() => setStep('shipping')}
            className="flex items-center justify-between w-[200px] h-[44px] border border-gray-300 bg-[#e8e8e8] px-4 text-sm">
            Shipping <span>&#8594;</span>
          </button>
        </div>
        <div className="w-[320px] flex-shrink-0">
          <div className="bg-white p-5 flex flex-col gap-4 relative">
            <span className="absolute top-3 right-3 text-[10px] text-blue-500">({cartItems.length})</span>
            <p className="text-xs font-bold uppercase">Your Order</p>
            {cartItems.map((item, i) => (
              <div key={i} className="flex gap-3 items-start border-b border-gray-100 pb-3">
                <img src={item.img} alt="" className="w-[70px] h-[70px] object-cover object-top bg-[#e8e8e8]" />
                <div className="flex-1">
                  <div className="flex justify-between">
                    <p className="text-xs font-medium">{item.name}</p>
                    <button className="text-[10px] text-gray-400 underline">Change</button>
                  </div>
                  <p className="text-[10px] text-gray-400">Size: {item.size}</p>
                  <p className="text-[10px] text-blue-400 mt-1">(1)</p>
                </div>
                <p className="text-xs font-semibold">${item.price}</p>
              </div>
            ))}
            <div className="flex flex-col gap-1 text-xs mt-1">
              <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>${total}.00</span></div>
              <div className="flex justify-between text-gray-500"><span>Shipping</span><span className="text-gray-400">Calculated at next step</span></div>
              <div className="flex justify-between font-bold text-sm mt-2 border-t border-gray-200 pt-2"><span>Total</span><span>${total}.00</span></div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (step === 'shipping') {
    return (
      <section className="bg-[#f4f4f4] min-h-screen px-10 py-8 flex gap-10">
        <div className="flex-1 flex flex-col gap-6">
          <div>
            <h1 className="text-2xl font-black uppercase">CHECKOUT</h1>
            <div className="flex gap-4 mt-2 text-xs text-gray-500">
              <span>INFORMATION</span>
              <span className="font-semibold text-black border-b border-black pb-1">SHIPPING</span>
              <span>PAYMENT</span>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold">SHIPPING METHOD</p>
            {[{ label: 'Standard Shipping', price: '$5', days: '5-7 days' }, { label: 'Express Shipping', price: '$15', days: '2-3 days' }].map((s, i) => (
              <label key={i} className="flex items-center justify-between border border-gray-300 bg-white px-4 h-[48px] cursor-pointer">
                <div className="flex items-center gap-3">
                  <input type="radio" name="shipping" className="w-3 h-3" />
                  <span className="text-xs">{s.label} ({s.days})</span>
                </div>
                <span className="text-xs font-semibold">{s.price}</span>
              </label>
            ))}
          </div>
          <div className="flex gap-3 mt-2">
            <button onClick={() => setStep('checkout')} className="border border-gray-300 px-6 h-[40px] text-xs">Back</button>
            <button className="bg-black text-white px-6 h-[40px] text-xs">Payment →</button>
          </div>
        </div>
        <div className="w-[300px] flex flex-col gap-4">
          <p className="text-xs font-semibold uppercase">Order Summary</p>
          {cartItems.map((item, i) => (
            <div key={i} className="flex gap-3 items-center">
              <img src={item.img} alt="" className="w-[60px] h-[60px] object-cover object-top bg-white" />
              <div className="flex-1">
                <p className="text-xs font-medium">{item.name}</p>
                <p className="text-[10px] text-gray-400">Size: {item.size}</p>
              </div>
              <p className="text-xs font-semibold">${item.price}</p>
            </div>
          ))}
          <div className="border-t border-gray-200 pt-3 flex flex-col gap-1 text-xs">
            <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>${total}</span></div>
            <div className="flex justify-between text-gray-500"><span>Shipping</span><span>$5</span></div>
            <div className="flex justify-between font-bold mt-1"><span>Total</span><span>${total + 5}</span></div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-[#f4f4f4] min-h-screen flex">
      <div className="w-[200px] flex-shrink-0 flex flex-col gap-5 text-sm px-6 py-8 border-r border-gray-200">
        <p className="font-bold text-base">Filters</p>
        <div>
          <p className="font-semibold mb-2 text-sm">Size</p>
          <div className="flex flex-wrap gap-1">
            {sizes.map(s => (
              <button key={s} onClick={() => setSelectedSize(s === selectedSize ? null : s)}
                className={`w-9 h-9 border text-xs font-medium ${selectedSize === s ? 'bg-black text-white border-black' : 'border-gray-300 bg-white'}`}>
                {s}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="flex justify-between items-center mb-2">
            <p className="font-semibold text-sm">Availability</p>
            <span className="text-gray-400 text-xs">^</span>
          </div>
          <label className="flex items-center gap-2 text-xs mb-1 cursor-pointer">
            <input type="checkbox" checked={availability} onChange={e => setAvailability(e.target.checked)} className="w-3 h-3" />
            <span>Availability</span><span className="text-blue-400">(450)</span>
          </label>
          <label className="flex items-center gap-2 text-xs cursor-pointer">
            <input type="checkbox" checked={outOfStock} onChange={e => setOutOfStock(e.target.checked)} className="w-3 h-3" />
            <span>Out Of Stack</span><span className="text-blue-400">(18)</span>
          </label>
        </div>
        {sideFilters.map(f => (
          <div key={f} className="flex justify-between items-center border-b border-gray-200 pb-2 cursor-pointer">
            <p className="font-semibold text-sm">{f}</p>
            <span className="text-gray-400 text-xs">›</span>
          </div>
        ))}
      </div>
      <div className="flex-1 px-6 py-8">
        <p className="text-xs text-gray-400 mb-1"><a href="/" className="hover:text-black">Home</a> / <span className="text-black font-medium">Products</span></p>
        <a href="/" className="text-xs text-gray-400 flex items-center gap-1 mb-3 hover:text-black">&#8592;&#8212;</a>
        <h1 className="text-2xl font-black uppercase mb-4">PRODUCTS</h1>
        <div className="flex gap-4 mb-6 items-start">
          <div className="flex items-center bg-white border border-gray-200 px-3 h-[36px] w-[220px] gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
            <input type="text" placeholder="Search" className="bg-transparent outline-none text-xs w-full" />
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex gap-1">
              {tabs1.map(t => (
                <button key={t} onClick={() => setActiveTab(t)}
                  className={`px-3 h-[17px] text-[10px] font-medium ${activeTab === t ? 'bg-black text-white' : 'bg-white border border-gray-200 text-gray-600'}`}>
                  {t}
                </button>
              ))}
            </div>
            <div className="flex gap-1">
              {tabs2.map(t => (
                <button key={t} onClick={() => setActiveTab(t)}
                  className={`px-3 h-[17px] text-[10px] ${activeTab === t ? 'bg-black text-white' : 'bg-white border border-gray-200 text-gray-500'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {products.map(p => (
            <div key={p.id} onClick={() => handleSelect(p)}
              className={`flex flex-col gap-2 cursor-pointer group border-2 ${selected?.id === p.id ? 'border-black' : 'border-transparent'}`}>
              <div className="overflow-hidden bg-white">
                <img src={p.img} alt={p.name} className="w-full h-[260px] object-cover object-top group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="flex justify-between items-start px-1 pb-1">
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <p className="text-[10px] text-gray-400">{p.category}</p>
                    <div className="flex gap-1">
                      {p.colors.map((c, i) => (
                        <span key={i} style={{ backgroundColor: c }} className="w-3 h-3 inline-block border border-gray-200" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs font-medium">{p.name}</p>
                </div>
                <p className="text-xs font-semibold">${p.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
