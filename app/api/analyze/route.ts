import { NextRequest, NextResponse } from "next/server";
import { analyzeAndGenerateProblems, Subject } from "@/utils/openai";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("image") as File;
    const subject = formData.get("subject") as Subject;
    const count = parseInt(formData.get("count") as string, 10);

    if (!file || !subject || !count) {
      return NextResponse.json(
        { error: "이미지, 과목, 문제 개수를 모두 입력해주세요." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");

    const result = await analyzeAndGenerateProblems(base64, subject, count);

    return NextResponse.json(result);
  } catch (error) {
    console.error("분석 오류:", error);
    return NextResponse.json(
      { error: "문제 분석 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요." },
      { status: 500 }
    );
  }
}

export const dynamic = "force-dynamic";
