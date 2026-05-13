import img1 from '../../assets/Rectangle 16.png'
import img2 from '../../assets/Rectangle 14.png'

export default function OurApproach() {
  return (
    <section className="bg-[#f4f4f4] px-10 py-20 text-center">
      <h2 className="text-2xl font-bold uppercase tracking-widest">OUR APPROACH TO FASHION DESIGN</h2>
      <p className="text-gray-500 mt-4 max-w-lg mx-auto text-xs leading-relaxed">
        at XIV QR, we blend creativity with craftsmanship to create fashion that transcends trends and stands the test of time. our design is meticulously crafted, ensuring the highest quality materials.
      </p>
      <p className="text-[10px] text-gray-400 mt-2 uppercase tracking-widest">AUGUSTIN TYLER</p>

      <div className="grid grid-cols-4 gap-3 mt-12">
        <img src={img1} alt="" className="h-[240px] w-full object-cover object-top" />
        <img src={img2} alt="" className="h-[240px] w-full object-cover object-top" />
        <img src={img1} alt="" className="h-[240px] w-full object-cover object-top" />
        <img src={img2} alt="" className="h-[240px] w-full object-cover object-top" />
      </div>
    </section>
  )
}
