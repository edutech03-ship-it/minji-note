"use client";

import { useState } from "react";
import SubjectSelector from "@/components/SubjectSelector";
import ImageUploader from "@/components/ImageUploader";
import ProblemCountSelector from "@/components/ProblemCountSelector";
import ResultDisplay from "@/components/ResultDisplay";
import MascotLeft from "@/components/MascotLeft";
import MascotRight from "@/components/MascotRight";
import { Subject, AnalysisResult } from "@/utils/openai";

export default function Home() {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [problemCount, setProblemCount] = useState(5);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (file: File) => {
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setResult(null);
    setError(null);
  };

  const handleGenerate = async () => {
    if (!subject || !imageFile) {
      setError("과목과 문제 사진을 모두 선택해주세요.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("image", imageFile);
      formData.append("subject", subject);
      formData.append("count", String(problemCount));

      const res = await fetch("/api/analyze", { method: "POST", body: formData });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "오류가 발생했습니다.");
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "알 수 없는 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  const canGenerate = !!subject && !!imageFile && !loading;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#ffffff" }}>
      {/* 헤더 */}
      <header className="sticky top-0 z-10 border-b-2 border-gray-100 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-3">
          <span className="text-2xl">🔮</span>
          <div>
            <h1 className="text-lg font-black text-violet-700 leading-tight tracking-tight">민지의 오답노트</h1>
            <p className="text-xs text-violet-400 font-semibold">AI 문제 생성기</p>
          </div>
          <div className="ml-auto flex gap-2 text-lg opacity-40 select-none">
            <span>✦</span>
            <span>🌙</span>
            <span>✦</span>
          </div>
        </div>
      </header>

      {/* 메인 3컬럼 레이아웃 */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        <div className="flex gap-6 items-start">

          {/* 왼쪽 캐릭터 */}
          {!result && (
            <div className="hidden xl:block w-64 2xl:w-72 flex-shrink-0 sticky top-24 h-[calc(100vh-7rem)]">
              <MascotLeft />
            </div>
          )}

          {/* 가운데 폼 */}
          <div className="flex-1 min-w-0 max-w-2xl mx-auto space-y-5">
            {/* 안내 카드 */}
            {!result && (
              <div className="bg-violet-600 border-2 border-violet-700 rounded-xl p-4 flex items-center gap-4">
                <span className="text-3xl">📸</span>
                <div>
                  <p className="text-sm font-black text-white">문제 사진을 올려주세요!</p>
                  <p className="text-xs text-violet-200 mt-0.5 font-medium">과목 선택 → 사진 업로드 → 문제 생성하기</p>
                </div>
              </div>
            )}

            <SubjectSelector selected={subject} onChange={setSubject} />
            <ImageUploader onImageSelect={handleImageSelect} preview={imagePreview} />
            <ProblemCountSelector count={problemCount} onChange={setProblemCount} />

            {error && (
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 text-sm text-red-600 font-semibold">
                {error}
              </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={!canGenerate}
              className={`w-full py-4 rounded-xl font-black text-base tracking-wide transition-all duration-150 border-2 ${
                canGenerate
                  ? "bg-violet-600 border-violet-700 text-white hover:bg-violet-700 active:translate-y-0.5 shadow-[4px_4px_0px_rgba(109,40,217,0.25)]"
                  : "bg-gray-100 border-gray-200 text-gray-300 cursor-not-allowed"
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  AI가 문제를 분석하고 있어요...
                </span>
              ) : (
                `🔮 문제 생성하기 (${problemCount}문항 + 빈칸 10문항)`
              )}
            </button>

            {result && (
              <div className="border-t-2 border-gray-100 pt-6">
                <ResultDisplay result={result} />
              </div>
            )}
          </div>

          {/* 오른쪽 캐릭터 */}
          {!result && (
            <div className="hidden xl:block w-64 2xl:w-72 flex-shrink-0 sticky top-24 h-[calc(100vh-7rem)]">
              <MascotRight />
            </div>
          )}

        </div>
      </main>

      <footer className="border-t-2 border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-4 text-center text-xs text-gray-400 font-bold">
          🔮 민지의 오답노트 · AI 기반 중학교 문제 생성 · 호무라와 함께!
        </div>
      </footer>
    </div>
  );
}
