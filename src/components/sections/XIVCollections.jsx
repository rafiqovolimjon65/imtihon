import { useNavigate } from 'react-router-dom'
import img1 from '../../assets/Rectangle 18 (1).png'
import img2 from '../../assets/Group 64.png'
import img3 from '../../assets/Group 65.png'

const filters = ['Filter', 'Men', 'Women', 'Kids']

const items = [
  { id: 1, img: img1, name: 'Faded Hem Graphic T-Shirt', price: '$180' },
  { id: 2, img: img2, name: 'Slim Straight Fit Jeans', price: '$180' },
  { id: 3, img: img3, name: 'Faded Hem Graphic T-Shirt', price: '$200' },
]

export default function XIVCollections() {
  const navigate = useNavigate()
  return (
    <section className="bg-[#f4f4f4] px-10 py-16">
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-4xl font-black uppercase leading-tight">
          XIV<br />COLLECTIONS<br />23-24
        </h2>
        <div className="flex gap-6 text-xs text-gray-500 mt-2">
          <span>Filters</span>
          <span>Sorting<br /><span className="text-gray-400">Most Popular</span></span>
        </div>
      </div>

      <div className="flex gap-3 mb-8">
        {filters.map((f) => (
          <button key={f} className="text-xs border border-gray-300 px-4 py-1 bg-[#e8e8e8]">{f}</button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {items.map((item) => (
          <div key={item.id} className="flex flex-col gap-2 cursor-pointer group">
            <div className="overflow-hidden bg-[#e8e8e8]">
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex justify-between items-center">
              <p className="text-xs font-medium">{item.name}</p>
              <p className="text-xs font-semibold">{item.price}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <button onClick={() => navigate('/products')} className="w-[32px] h-[32px] border border-gray-400 flex items-center justify-center text-gray-500 bg-[#e8e8e8] text-sm">&#8964;</button>
      </div>
    </section>
  )
}
