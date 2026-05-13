import logo1 from '../assets/Group 36.png'
import logo2 from '../assets/Group 53.png'
import logo3 from '../assets/Group 8 (1).png'
import logo4 from '../assets/Group 7 (1).png'
import logo5 from '../assets/Group 6.png'

export default function Header() {
  return (
    <header className="bg-[#f4f4f4] flex px-10 py-[61px] w-full">
      <nav className="w-full relative flex items-center">
        <div className="flex items-center gap-[34px]">
          <div>
            <img src={logo1} alt="Logo" className="h-[16px] w-[26px]" />
          </div>
          <a href="/">Home</a>
          <a href="/products">Collections</a>
          <span>New</span>
        </div>
        <div className="absolute left-1/2 -translate-x-1/2">
          <img className="w-[50px] h-[50px]" src={logo2} alt="" />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <img className="w-[50px] h-[50px]" src={logo3} alt="" />
          <h2 className="rounded-full bg-black h-[50px] w-[50px] flex items-center justify-center text-white">Cart</h2>
          <img className="w-[50px] h-[50px]" src={logo4} alt="" />
          <img className="w-[50px] h-[50px]" src={logo5} alt="" />
        </div>
      </nav>
    </header>
  )
}
