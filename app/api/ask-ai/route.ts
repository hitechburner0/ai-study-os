import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { question } = await req.json();

    const result = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
      contents: question,
    });

    return NextResponse.json({
      answer: result.text || "No response received.",
    });
  } catch (error: any) {
    console.error("Gemini Error:", error);

    return NextResponse.json(
      {
        answer: error.message || "Something went wrong.",
      },
      { status: 500 }
    );
  }
}