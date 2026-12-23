export interface ThesisGroup {
  category: string;
  items: string[];
}

interface AssetThesesScrollProps {
  groups: ThesisGroup[];
}

function CategoryIcon({ category }: { category: string }) {
  const cls = "h-5 w-5 text-[#0a0a0b]/75 shrink-0";

  if (category.toLowerCase().includes("commodit")) {
    return (
      <svg
        className={cls}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" />
        <path d="M12 12 4 7.5" />
        <path d="M12 12l8-4.5" />
        <path d="M12 12v9" />
      </svg>
    );
  }

  if (category.toLowerCase().includes("renda")) {
    return (
      <svg
        className={cls}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 21h18" />
        <path d="M5 21V9" />
        <path d="M19 21V9" />
        <path d="M9 21v-6" />
        <path d="M15 21v-6" />
        <path d="M2 9 12 3l10 6" />
      </svg>
    );
  }

  return (
    <svg
      className={cls}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14 14 0 0 1 0 18" />
      <path d="M12 3a14 14 0 0 0 0 18" />
    </svg>
  );
}

function ThesisSlot({
  item,
  category,
}: {
  item: string;
  category: string;
}) {
  return (
    <div className="group flex items-center justify-between gap-4 border-b border-[#0a0a0b]/12 py-3.5">
      <span className="font-serif-editorial text-[17px] md:text-[18px] leading-[1.3] text-[#0a0a0b]/75 group-hover:translate-x-1 transition-transform duration-300">
        {item}
      </span>
      <span className="shrink-0 opacity-40 group-hover:opacity-85 transition-opacity duration-300">
        <CategoryIcon category={category} />
      </span>
    </div>
  );
}

export function AssetThesesScroll({ groups }: AssetThesesScrollProps) {
  return (
    <div className="space-y-16 md:space-y-20">
      {groups.map((group) => (
        <div
          key={group.category}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start"
        >
          <div className="lg:col-span-4 lg:sticky lg:top-28 flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-[2px] bg-[#0a0a0b] text-[#f5f4f0] shrink-0 [&>svg]:text-[#f5f4f0] [&>svg]:h-4 [&>svg]:w-4">
              <CategoryIcon category={group.category} />
            </span>
            <h3 className="font-serif-editorial text-[20px] md:text-[26px] leading-[1.15] text-[#0a0a0b]">
              {group.category}
            </h3>
          </div>

          <div className="lg:col-span-8 border-t border-[#0a0a0b]/12">
            {group.items.map((item) => (
              <ThesisSlot
                key={item}
                item={item}
                category={group.category}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
