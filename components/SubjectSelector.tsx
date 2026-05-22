"use client";

import { Subject } from "@/utils/openai";

interface SubjectSelectorProps {
  selected: Subject | null;
  onChange: (subject: Subject) => void;
}

const SUBJECTS: { value: Subject; emoji: string; activeColor: string }[] = [
  { value: "국어", emoji: "📖", activeColor: "bg-violet-600 border-violet-700 text-white" },
  { value: "영어", emoji: "🌏", activeColor: "bg-purple-600 border-purple-700 text-white" },
  { value: "수학", emoji: "📐", activeColor: "bg-indigo-600 border-indigo-700 text-white" },
  { value: "과학", emoji: "🔬", activeColor: "bg-blue-600 border-blue-700 text-white" },
  { value: "역사", emoji: "🏛️", activeColor: "bg-fuchsia-600 border-fuchsia-700 text-white" },
];

export default function SubjectSelector({ selected, onChange }: SubjectSelectorProps) {
  return (
    <div className="w-full bg-white border-2 border-gray-200 rounded-xl p-4 shadow-sm">
      <h2 className="text-xs font-black text-gray-400 mb-3 uppercase tracking-widest">
        📌 과목 선택
      </h2>
      <div className="flex flex-wrap gap-2">
        {SUBJECTS.map(({ value, emoji, activeColor }) => {
          const isActive = selected === value;
          return (
            <button
              key={value}
              onClick={() => onChange(value)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg border-2 font-black text-sm transition-all duration-100 ${
                isActive
                  ? `${activeColor} shadow-[3px_3px_0px_rgba(109,40,217,0.25)]`
                  : "border-gray-200 bg-gray-50 text-gray-400 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-600"
              }`}
            >
              <span>{emoji}</span>
              <span>{value}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
