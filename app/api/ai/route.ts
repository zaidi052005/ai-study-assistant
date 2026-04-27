import { NextResponse } from "next/server";
import Groq from "groq-sdk";

export async function POST(request: Request) {
  try {
    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY!,
    });

    const { text, type } = await request.json();

    if (!text) {
      return NextResponse.json(
        { error: "No text provided" },
        { status: 400 }
      );
    }

    let prompt = "";

    if (type === "summarize") {
      prompt = `Summarize this text clearly and concisely: ${text}`;
    } else if (type === "explain") {
      prompt = `Explain this text simply: ${text}`;
    } else if (type === "quiz") {
      prompt = `Create a quiz with answers: ${text}`;
    } else if (type === "flashcards") {
      prompt = `Turn into flashcards Q/A: ${text}`;
    } else {
      prompt = text;
    }
const completion = await groq.chat.completions.create({
model: "llama-3.1-8b-instant",  messages: [{ role: "user", content: prompt }],
  temperature: 0.5,
});

    return NextResponse.json({
      response: completion.choices[0]?.message?.content ?? "No output",
    });
  } catch (error: any) {
    console.log("AI ERROR:", error);

    return NextResponse.json(
      { error: error.message || "Server error" },
      { status: 500 }
    );
  }
}