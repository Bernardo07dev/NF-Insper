export interface EquityDeliverable {
  num: string;
  title: string;
  desc: string;
}

interface EquityPathwayProps {
  items: EquityDeliverable[];
}

export function EquityPathway({ items }: EquityPathwayProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
      {items.map((item, idx) => (
        <div key={item.title} className="flex flex-col items-start">
          <div className="flex items-center gap-3">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#0a0a0b] text-[#f5f4f0] font-serif-editorial font-light text-[13px] leading-none tabular-nums text-center pt-px">
              {idx + 1}
            </span>

            <h3 className="font-serif-editorial text-[21px] leading-[1.2] text-[#0a0a0b]">
              {item.title}
            </h3>
          </div>
          <p className="mt-3 text-[14px] leading-[1.6] text-[#0a0a0b]/68 max-w-[30ch]">
            {item.desc}
          </p>
        </div>
      ))}
    </div>
  );
}
