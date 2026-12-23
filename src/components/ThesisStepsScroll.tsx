export interface ThesisStep {
  step: string;
  title: string;
  desc: string;
}

interface ThesisStepsScrollProps {
  steps: ThesisStep[];
}

function StepIcon({ index }: { index: number }) {
  const cls = "h-5 w-5 text-[#0a0a0b]/70";
  if (index === 0) {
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
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
    );
  }
  if (index === 1) {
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
        <path d="M4 19V5" />
        <path d="M4 19h16" />
        <path d="M8 15v-3" />
        <path d="M13 15V9" />
        <path d="M18 15v-5" />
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
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h4" />
    </svg>
  );
}

export function ThesisStepsScroll({ steps }: ThesisStepsScrollProps) {
  return (
    <div className="mt-16">
      <p className="font-serif-editorial text-[24px] leading-[1.2] text-[#0a0a0b] mb-8">
        Como uma tese é construída
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
        {steps.map((item, idx) => (
          <article key={item.step} className="max-w-[36ch]">
            <StepIcon index={idx} />
            <h3 className="mt-4 font-serif-editorial text-[21px] leading-[1.3] text-[#0a0a0b]">
              {item.title}
            </h3>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#0a0a0b]/65">
              {item.desc}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
