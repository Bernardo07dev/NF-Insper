export function PartnerLogos() {
  return (
    <div className="max-w-[1120px] mx-auto grid grid-cols-2 gap-x-6 gap-y-9 py-4 items-center justify-items-center md:flex md:flex-wrap md:items-center md:justify-between md:gap-x-10 md:gap-y-6">
      {/* J.P. Morgan */}
      <div className="text-[#0a0a0b]/55 hover:text-[#0a0a0b] transition-colors duration-300 select-none">
        <span className="font-serif-editorial font-light text-[25px] md:text-[32px] tracking-[-0.015em] leading-none">
          J.P.Morgan
        </span>
      </div>

      {/* Bradesco BBI */}
      <div className="text-[#0a0a0b]/55 hover:text-[#0a0a0b] transition-colors duration-300 select-none flex items-baseline gap-1.5">
        <span className="text-[18px] md:text-[22px] font-light tracking-[-0.02em] leading-none">
          bradesco
        </span>
        <span className="text-[17px] md:text-[21px] font-semibold tracking-[0.04em] leading-none">
          BBI
        </span>
      </div>

      {/* XP Inc */}
      <div className="text-[#0a0a0b]/55 hover:text-[#0a0a0b] transition-colors duration-300 select-none flex items-baseline gap-1.5">
        <span className="text-[21px] md:text-[26px] font-semibold tracking-[-0.04em] leading-none">
          XP
        </span>
        <span className="text-[17px] md:text-[21px] font-extralight tracking-[0.02em] leading-none">
          inc.
        </span>
      </div>

      {/* BNP Paribas */}
      <div className="text-[#0a0a0b]/55 hover:text-[#0a0a0b] transition-colors duration-300 select-none">
        <span className="text-[14px] md:text-[17px] font-medium tracking-[0.18em] md:tracking-[0.2em] uppercase leading-none">
          BNP PARIBAS
        </span>
      </div>

      {/* MMZR Family Office */}
      <div className="col-span-2 md:col-span-1 text-[#0a0a0b]/55 hover:text-[#0a0a0b] transition-colors duration-300 select-none flex flex-col items-center">
        <span className="font-serif-editorial font-normal text-[20px] md:text-[23px] tracking-[0.22em] leading-none">
          MMZR
        </span>
        <span className="mt-1.5 text-[9px] font-light tracking-[0.28em] uppercase opacity-75 leading-none">
          Family Office
        </span>
      </div>
    </div>
  );
}
