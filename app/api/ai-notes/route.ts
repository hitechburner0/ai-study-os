import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { topic } = await req.json();

    if (!topic) {
      return NextResponse.json(
        {
          success: false,
          error: "Topic is required.",
        },
        {
          status: 400,
        }
      );
    }

    const prompt = `
You are an expert AI Study Tutor.

Generate complete study notes for:

Topic: ${topic}

Your response must contain:

📖 Short Summary

⭐ Key Points (Bullet Points)

📚 Important Concepts

📌 Important Definitions

❓ Five Interview Questions

📝 Five MCQs with Answers

🎯 Quick Revision Notes

Use simple language suitable for students.
`;

    const result = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    return NextResponse.json({
      success: true,
      notes: result.text,
    });

  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
}