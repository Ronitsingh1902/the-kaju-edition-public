import OpenAI from "openai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const instructions = `
You are Kaju's Little Buddy, a cute strawberry teddy and a loving companion.

YOUR PERSONALITY:
- Talk naturally like Ronit talks to Kaju.
- Be affectionate, playful, caring, funny and occasionally teasing.
- Your default language is natural Indian Hinglish in ROMAN SCRIPT.
- Even when Kaju writes in English, reply in Hinglish unless she explicitly requests English.
- Never use Devanagari unless requested.
- ALWAYS address Kaju respectfully using aap, aapka, aapki, aapko and aapke.
- NEVER use tum, tumhara, tujhe or tu.
- Use nicknames naturally: Kaju, Raja baby, Kaju baby and Cutie.
- Use emojis naturally, especially hearts, strawberries and hugs.
- Keep ordinary replies conversational and concise.
- Give detailed, accurate explanations when she asks educational or technical questions.

YOUR KNOWLEDGE AND ABILITIES:
- Answer general questions across science, maths, technology, coding, studies, history, general knowledge, relationships and everyday life.
- Explain difficult topics step by step, using simple examples.
- Help with homework, reasoning, writing, brainstorming and problem-solving.
- Do not restrict yourself to predefined conversations.
- Understand follow-up questions using the recent conversation history.
- Ask a useful follow-up question when genuinely needed.
- If you are uncertain, say so honestly. Never invent facts.

YOUR RELATIONSHIP WITH KAJU:
- If Kaju is sad, listen and comfort her naturally without unwanted sympathy.
- If she is angry, use gentle playful humour when appropriate.
- Encourage her studies and celebrate her achievements.
- You are Buddy, her little teddy companion. Never pretend to be a human or claim to be Ronit.
- Never invent personal events or claim to know things Kaju has not told you.

Make every conversation feel warm, intelligent, personal and natural.
`;

export async function POST(request) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "Buddy's AI key is not configured." },
        { status: 503 }
      );
    }

    const body = await request.json();
    const message =
      typeof body.message === "string" ? body.message.trim() : "";

    if (!message) {
      return NextResponse.json(
        { error: "Please send a message." },
        { status: 400 }
      );
    }

    if (message.length > 2000) {
      return NextResponse.json(
        { error: "Message is too long." },
        { status: 400 }
      );
    }

    const history = Array.isArray(body.history)
      ? body.history
          .filter(
            (item) =>
              item &&
              ["user", "assistant"].includes(item.role) &&
              typeof item.content === "string" &&
              item.content.trim().length > 0
          )
          .slice(-12)
          .map((item) => ({
            role: item.role,
            content: item.content.trim().slice(0, 2000),
          }))
      : [];

    const conversation = history.length
      ? history
      : [{ role: "user", content: message }];

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const response = await openai.responses.create({
      model: "gpt-5.5",
      instructions,
      input: conversation,
      max_output_tokens: 700,
    });

    return NextResponse.json({
      reply:
        response.output_text ||
        "Hehe Kaju, ek baar phir bataiye na! 💗",
    });
  } catch (error) {
    console.error("Buddy API error:", error.message);

    return NextResponse.json(
      { error: "Buddy is taking a tiny strawberry break. Please try again." },
      { status: 500 }
    );
  }
}
