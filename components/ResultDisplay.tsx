"use client";

import { useState } from "react";
import { AnalysisResult } from "@/utils/openai";

interface ResultDisplayProps {
  result: AnalysisResult;
}

export default function ResultDisplay({ result }: ResultDisplayProps) {
  const [openAnswers, setOpenAnswers] = useState<Record<number, boolean>>({});
  const [openFillAnswers, setOpenFillAnswers] = useState<Record<number, boolean>>({});
  const [activeTab, setActiveTab] = useState<"problems" | "fill">("problems");

  const toggleAnswer = (i: number) =>
    setOpenAnswers((prev) => ({ ...prev, [i]: !prev[i] }));

  const toggleFillAnswer = (i: number) =>
    setOpenFillAnswers((prev) => ({ ...prev, [i]: !prev[i] }));

  return (
    <div className="space-y-4">
      {/* 주제 요약 */}
      <div className="bg-violet-600 border-2 border-violet-700 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <span>🎯</span>
          <h3 className="font-black text-white text-sm">주제 분석</h3>
        </div>
        <p className="text-violet-100 text-sm leading-relaxed font-medium">{result.topicSummary}</p>
      </div>

      {/* 핵심 개념 */}
      <div className="bg-gray-50 border-2 border-gray-200 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-3">
          <span>💡</span>
          <h3 className="font-black text-gray-700 text-sm">핵심 개념 정리</h3>
        </div>
        <div
          className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap"
          dangerouslySetInnerHTML={{ __html: result.conceptExplanation.replace(/\n/g, "<br/>") }}
        />
      </div>

      {/* 탭 */}
      <div className="flex border-2 border-gray-200 rounded-xl overflow-hidden">
        <button
          onClick={() => setActiveTab("problems")}
          className={`flex-1 px-4 py-3 text-sm font-black transition-colors ${
            activeTab === "problems"
              ? "bg-violet-600 text-white"
              : "bg-white text-gray-400 hover:bg-violet-50 hover:text-violet-600"
          }`}
        >
          유사 문제 ({result.generatedProblems.length}문항)
        </button>
        <div className="w-px bg-gray-200" />
        <button
          onClick={() => setActiveTab("fill")}
          className={`flex-1 px-4 py-3 text-sm font-black transition-colors ${
            activeTab === "fill"
              ? "bg-violet-600 text-white"
              : "bg-white text-gray-400 hover:bg-violet-50 hover:text-violet-600"
          }`}
        >
          빈칸 뚫기 ({result.fillInBlankProblems.length}문항)
        </button>
      </div>

      {/* 유사 문제 */}
      {activeTab === "problems" && (
        <div className="space-y-3">
          {result.generatedProblems.map((problem, i) => (
            <div key={i} className="border-2 border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
              <div className="p-4">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-violet-600 border-2 border-violet-700 text-white text-xs font-black flex items-center justify-center">
                    {problem.number}
                  </span>
                  <p className="text-gray-800 text-sm leading-relaxed font-semibold">{problem.question}</p>
                </div>

                {problem.options && problem.options.length > 0 && (
                  <div className="mt-3 ml-10 space-y-1.5">
                    {problem.options.map((opt, j) => (
                      <div key={j} className="text-sm text-gray-600 bg-gray-50 border-2 border-gray-200 rounded-lg px-3 py-2 font-medium">
                        {opt}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t-2 border-gray-100 px-4 py-3 bg-gray-50">
                <button
                  onClick={() => toggleAnswer(i)}
                  className="text-xs font-black text-violet-500 hover:text-violet-700 transition-colors"
                >
                  {openAnswers[i] ? "정답 숨기기 ▲" : "정답 및 해설 보기 ▼"}
                </button>
                {openAnswers[i] && (
                  <div className="mt-3 space-y-2">
                    <span className="inline-block text-xs font-black text-green-800 bg-green-100 border-2 border-green-300 px-3 py-1 rounded-lg">
                      정답: {problem.answer}
                    </span>
                    <p className="text-xs text-gray-600 leading-relaxed font-medium">{problem.explanation}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 빈칸 뚫기 */}
      {activeTab === "fill" && (
        <div className="space-y-3">
          {result.fillInBlankProblems.map((problem, i) => (
            <div key={i} className="border-2 border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
              <div className="p-4">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-fuchsia-600 border-2 border-fuchsia-700 text-white text-xs font-black flex items-center justify-center">
                    {problem.number}
                  </span>
                  <p className="text-gray-800 text-sm leading-relaxed font-semibold">{problem.sentence}</p>
                </div>
                {problem.hint && (
                  <p className="ml-10 mt-2 text-xs text-violet-500 font-semibold">힌트: {problem.hint}</p>
                )}
              </div>

              <div className="border-t-2 border-gray-100 px-4 py-3 bg-gray-50">
                <button
                  onClick={() => toggleFillAnswer(i)}
                  className="text-xs font-black text-fuchsia-500 hover:text-fuchsia-700 transition-colors"
                >
                  {openFillAnswers[i] ? "정답 숨기기 ▲" : "정답 보기 ▼"}
                </button>
                {openFillAnswers[i] && (
                  <div className="mt-2">
                    <span className="inline-block text-xs font-black text-green-800 bg-green-100 border-2 border-green-300 px-3 py-1 rounded-lg">
                      정답: {problem.answer}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
