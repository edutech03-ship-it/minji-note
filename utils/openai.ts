import OpenAI from "openai";

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export type Subject = "국어" | "영어" | "수학" | "과학" | "역사";

export interface AnalysisResult {
  topicSummary: string;
  conceptExplanation: string;
  generatedProblems: GeneratedProblem[];
  fillInBlankProblems: FillInBlankProblem[];
}

export interface GeneratedProblem {
  number: number;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface FillInBlankProblem {
  number: number;
  sentence: string;
  answer: string;
  hint?: string;
}

export async function analyzeAndGenerateProblems(
  base64Image: string,
  subject: Subject,
  problemCount: number
): Promise<AnalysisResult> {
  const subjectContext: Record<Subject, string> = {
    국어: "중학교 국어 (문법, 문학, 독해, 쓰기)",
    영어: "중학교 영어 (문법, 독해, 어휘, 영작)",
    수학: "중학교 수학 (대수, 기하, 통계, 함수)",
    과학: "중학교 과학 (물리, 화학, 생물, 지구과학)",
    역사: "중학교 역사 (한국사, 세계사, 시대별 사건)",
  };

  const prompt = `당신은 중학교 ${subject} 전문 교사입니다.

업로드된 문제 이미지를 분석하여 다음 형식의 JSON으로 응답해주세요:

{
  "topicSummary": "문제의 핵심 주제 및 단원명 (2-3문장)",
  "conceptExplanation": "관련 핵심 개념 설명 (상세하게, 마크다운 형식 사용 가능)",
  "generatedProblems": [
    {
      "number": 1,
      "question": "문제 내용",
      "options": ["① 보기1", "② 보기2", "③ 보기3", "④ 보기4", "⑤ 보기5"],
      "answer": "정답",
      "explanation": "해설"
    }
  ],
  "fillInBlankProblems": [
    {
      "number": 1,
      "sentence": "( ) 안에 들어갈 말을 쓰시오. 예문에서 ( ) 부분을 채워라.",
      "answer": "정답",
      "hint": "힌트 (선택)"
    }
  ]
}

규칙:
- 과목: ${subjectContext[subject]}
- 업로드 문제와 동일한 주제/개념의 유사한 문제를 ${problemCount}개 생성
- 객관식(5지선다) 또는 서술형 혼합으로 구성
- 빈칸 뚫기 문제는 정확히 10개 생성
- 중학교 수준에 맞는 난이도
- 반드시 순수 JSON만 응답 (마크다운 코드블록 없이)`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      {
        role: "user",
        content: [
          {
            type: "image_url",
            image_url: {
              url: `data:image/jpeg;base64,${base64Image}`,
              detail: "high",
            },
          },
          {
            type: "text",
            text: prompt,
          },
        ],
      },
    ],
    max_tokens: 4000,
    temperature: 0.7,
  });

  const content = response.choices[0].message.content || "{}";
  const cleaned = content.replace(/```json\n?|\n?```/g, "").trim();
  return JSON.parse(cleaned) as AnalysisResult;
}
