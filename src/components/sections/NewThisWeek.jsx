import { useNavigate } from 'react-router-dom'
import img1 from '../../assets/Rectangle 17.png'
import img3 from '../../assets/Rectangle 18.png'

const products = [
  { id: 1, img: img1, name: 'Embroidered Oversized Shirt', price: '$180', category: 'Outer Wear' },
  { id: 2, img: img3, name: 'Classic Slim Fit Tee', price: '$95', category: 'Inner Wear' },
  { id: 3, img: img1, name: 'Ribbed Knit T-Shirt', price: '$110', category: 'Inner Wear' },
  { id: 4, img: img3, name: 'Fade Sleeve Zipper', price: '$140', category: 'Outer Wear' },
]

export default function NewThisWeek() {
  const navigate = useNavigate()
  return (
    <section id="new-this-week" className="bg-[#f4f4f4] px-10 py-16">
      <div className="flex justify-between items-start mb-8">
        <h2 className="text-4xl font-black uppercase leading-tight">
          NEW<br />THIS WEEK<sup className="text-xs font-normal align-super">06</sup>
        </h2>
        <span className="text-xs text-gray-400 mt-2">See All</span>
      </div>

      <div className="grid grid-cols-4 gap-5">
        {products.map((p) => (
          <div key={p.id} className="flex flex-col gap-2 cursor-pointer group">
            <div className="overflow-hidden bg-[#e8e8e8]">
              <img
                src={p.img}
                alt={p.name}
                className="w-full h-[280px] object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="text-[10px] text-gray-400 mt-1">{p.category}</p>
            <div className="flex justify-between items-center">
              <p className="text-xs font-medium">{p.name}</p>
              <p className="text-xs font-semibold">{p.price}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2 mt-6">
        <button className="w-[32px] h-[32px] border border-gray-400 flex items-center justify-center text-gray-500 bg-[#e8e8e8] text-sm">&#8249;</button>
        <button onClick={() => navigate('/products')} className="w-[32px] h-[32px] border border-gray-400 flex items-center justify-center text-gray-500 bg-[#e8e8e8] text-sm">&#8250;</button>
      </div>
    </section>
  )
}
