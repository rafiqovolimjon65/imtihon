import logo2 from '../../assets/Group 53.png'

export default function Footer() {
  return (
    <footer className="bg-[#f4f4f4] px-10 pt-16 pb-8 border-t border-gray-200 relative">
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-1">
          <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-2">INFO</p>
          <span className="text-xs text-gray-600">PRICING</span>
          <span className="text-xs text-gray-600">ABOUT</span>
          <span className="text-xs text-gray-600">CONTACTS</span>
          <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-6 mb-2">LANGUAGES</p>
          <span className="text-xs text-gray-600">ENG</span>
          <span className="text-xs text-gray-600">ESP</span>
          <span className="text-xs text-gray-600">SVE</span>
        </div>
        <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <img src={logo2} alt="logo" className="w-[40px] h-[40px]" />
          <p className="text-5xl font-black leading-none text-center">XIV<br />QR</p>
        </div>
      </div>
      <div className="flex justify-center items-center mt-12 pb-4 text-[10px] text-gray-400">
        <span>© 2024 — copyright</span>
      </div>
    </footer>
  )
}
