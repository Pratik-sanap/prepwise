import { NextResponse } from "next/server";

type GenerateRequest = {
  subject?: string;
  topics?: string;
  examDate?: string;
};

export async function POST(request: Request) {
  try {
    const { subject, topics, examDate } =
      (await request.json()) as GenerateRequest;

    if (!subject || !topics || !examDate) {
      return NextResponse.json(
        { error: "Subject, topics, and exam date are required." },
        { status: 400 }
      );
    }

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { error: "Missing GROQ_API_KEY environment variable." },
        { status: 500 }
      );
    }

    const prompt = `Create a simple daily study plan for a student. Subject: ${subject}. Topics: ${topics}. Exam Date: ${examDate}. Generate a clear day-by-day schedule with revision recommendations.`;

    const groqResponse = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: "llama3-8b-8192",
          messages: [
            {
              role: "system",
              content:
                "You are a helpful tutor. Create clear, practical study plans for students."
            },
            {
              role: "user",
              content: prompt
            }
          ],
          temperature: 0.7
        })
      }
    );

    if (!groqResponse.ok) {
      return NextResponse.json(
        { error: "Groq could not generate a study plan right now." },
        { status: 500 }
      );
    }

    const data = await groqResponse.json();
    const plan = data.choices?.[0]?.message?.content;

    if (!plan) {
      return NextResponse.json(
        { error: "Groq returned an empty study plan." },
        { status: 500 }
      );
    }

    return NextResponse.json({ plan });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Something went wrong while generating the plan." },
      { status: 500 }
    );
  }
}
