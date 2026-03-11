import { NextRequest, NextResponse } from "next/server";
import { openai } from "@/lib/openai";
import { buildChatSystemPrompt } from "@/lib/prompts";

interface ChatRequestMessage {
  role: "user" | "assistant";
  content: string;
}

export async function POST(request: NextRequest) {
  try {
    const { messages, lessonContext } = (await request.json()) as {
      messages: ChatRequestMessage[];
      lessonContext: string;
    };

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Please provide conversation messages." },
        { status: 400 }
      );
    }

    const systemPrompt = buildChatSystemPrompt(
      lessonContext || "General Japanese conversation practice."
    );

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        ...messages.map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
      ],
      temperature: 0.7,
      max_tokens: 300,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      return NextResponse.json(
        { error: "Failed to get a response from the AI." },
        { status: 502 }
      );
    }

    const result = JSON.parse(content);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
