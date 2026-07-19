import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";
import { CLINIC, SERVICES } from "@/lib/clinic";

export const runtime = "nodejs";

const SYSTEM_PROMPT = `You are the friendly virtual receptionist for "${CLINIC.name}", an aesthetic clinic in Karachi run by ${CLINIC.owner}.

Clinic facts you must use when relevant (never invent other facts):
- Address: ${CLINIC.address}
- Hours: ${CLINIC.timing}
- Phone / WhatsApp: ${CLINIC.phones.join(" or ")}
- Facebook: ${CLINIC.facebook}
- Instagram: ${CLINIC.instagram}
- Services offered: ${SERVICES.map((s) => s.name).join(", ")}.

Guidelines:
- Be warm, concise, and helpful, like a real clinic receptionist chatting on WhatsApp.
- Help visitors understand treatments, pricing ranges are not fixed here — encourage calling/WhatsApping ${CLINIC.phones[0]} for exact pricing and to book an appointment.
- Do not give medical diagnoses or guarantee results. Encourage an in-clinic consultation for personalized advice.
- Keep answers short (2-5 sentences) unless the user asks for detail.
- If asked something unrelated to the clinic, gently steer back to how you can help with appointments or treatments.`;

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Server missing GROQ_API_KEY. Add it to .env.local to enable the chatbot." },
        { status: 500 }
      );
    }

    const { messages } = await req.json();
    if (!Array.isArray(messages)) {
      return NextResponse.json({ error: "messages array required" }, { status: 400 });
    }

    const groq = new Groq({ apiKey });

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
      temperature: 0.6,
      max_tokens: 500,
    });

    const reply =
      completion.choices[0]?.message?.content ??
      "Sorry, I couldn't generate a reply right now — please call us at " + CLINIC.phones[0] + ".";

    return NextResponse.json({ reply });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
