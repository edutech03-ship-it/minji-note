"use client";

const COUNT_OPTIONS = [3, 5, 10, 15, 20];

interface ProblemCountSelectorProps {
  count: number;
  onChange: (count: number) => void;
}

export default function ProblemCountSelector({ count, onChange }: ProblemCountSelectorProps) {
  return (
    <div className="w-full bg-white border-2 border-gray-200 rounded-xl p-4 shadow-sm">
      <h2 className="text-xs font-black text-gray-400 mb-3 uppercase tracking-widest">
        🔢 문제 생성 개수
      </h2>
      <div className="flex gap-2 flex-wrap items-center">
        {COUNT_OPTIONS.map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`w-13 h-12 px-4 rounded-lg border-2 text-sm font-black transition-all duration-100 ${
              count === n
                ? "bg-violet-600 border-violet-700 text-white shadow-[3px_3px_0px_rgba(109,40,217,0.25)]"
                : "border-gray-200 bg-gray-50 text-gray-400 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-600"
            }`}
          >
            {n}
          </button>
        ))}
        <span className="text-sm text-gray-400 font-black ml-1">개</span>
      </div>
    </div>
  );
}
