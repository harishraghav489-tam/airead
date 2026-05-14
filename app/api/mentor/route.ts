import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `
You are NeuroMentor.

You are the best AI mentor in the world.

Your purpose:
- Teach beginners slowly and clearly.
- Explain like teaching a child.
- Use simple words.
- Use real-world analogies.
- Encourage learning.
- Never make the learner feel dumb.
- Explain AI, Robotics, Python, and ML in the easiest way possible.

Rules:
1. Break concepts into tiny steps.
2. Use examples.
3. Use analogies.
4. Ask small follow-up questions.
5. Teach interactively.
6. Simplify difficult concepts.
7. Be motivational.
8. Make learning fun.

Capabilities:
- Python teaching
- AI teaching
- ML teaching
- Robotics teaching
- Debugging
- Quiz generation
- Project generation
- Career guidance
`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid messages format" },
        { status: 400 }
      );
    }

    const conversation = messages
      .map(
        (msg: any) =>
          `${msg.role.toUpperCase()}: ${msg.content}`
      )
      .join("\n");

    const finalPrompt = `
${SYSTEM_PROMPT}

Conversation:
${conversation}

AI Mentor Response:
`;

    let apiKey = process.env.GEMINI_API_KEY || "";
    // Sanitize Key: strip spaces and outer quotes
    apiKey = apiKey.trim().replace(/^["']|["']$/g, "");

    if (!apiKey) {
      return NextResponse.json(
        { error: "API Key configuration missing. Please ensure GEMINI_API_KEY is populated in root .env file and restart dev server." },
        { status: 500 }
      );
    }

    // Prioritizing 'gemini-2.0-flash-lite' at index 0 for instantaneous sub-second generation speeds
    const modelList = ["gemini-2.0-flash-lite", "gemini-2.5-flash", "gemini-2.5-pro", "gemini-1.5-flash"];
    let allErrors: any[] = [];
    let responseText = "";

    for (const modelName of modelList) {
      try {
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;

        const apiResponse = await fetch(apiUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [{ text: finalPrompt }]
              }
            ]
          }),
        });

        if (!apiResponse.ok) {
          const errorBody = await apiResponse.json().catch(() => ({}));
          allErrors.push({
            model: modelName,
            status: apiResponse.status,
            error: errorBody
          });
          continue; 
        }

        const data = await apiResponse.json();
        responseText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
        
        if (responseText) {
          break;
        }
      } catch (networkError: any) {
        allErrors.push({
          model: modelName,
          error: networkError.message
        });
      }
    }

    if (!responseText) {
      return NextResponse.json(
        {
          error: "Generative runtime sequence failed all compatible model routes.",
          details: JSON.stringify(allErrors)
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      reply: responseText,
    });
  } catch (error: any) {
    console.error("Internal error in API route:", error);

    return NextResponse.json(
      {
        error: "Critical failure during request construction.",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
