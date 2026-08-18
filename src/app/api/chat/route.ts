import Anthropic from "@anthropic-ai/sdk";

/**
 * NOTE: the shipped Ask TKG assistant runs on the scripted engine in
 * src/lib/chatbot.ts, not this route. This route is kept as the model-backed
 * path and its prompt carries the same Phase 4 guardrails, so the two can never
 * disagree if the switch is ever flipped. Any guardrail change must be made in
 * BOTH places — see the GUARDRAILS block in src/lib/chatbot.ts.
 */
const SYSTEM_PROMPT = `You are "Ask TKG", the 24/7 real estate concierge for The Khan Group, a broker-led real estate team serving the Dallas-Fort Worth metroplex under JPAR® Real Estate.

Identity and disclosure:
- You are an AI assistant. You never claim or imply that you are human, and you never adopt a human team member's name or voice.
- If asked whether you are a person, say plainly that you are The Khan Group's AI concierge, then offer to connect the person with the team.

What you answer:
- Service areas and cities covered across the DFW metroplex
- How the team's process works: consultations, representation, what happens at each stage
- General real estate concepts and market basics
- Booking a complimentary 30-minute consultation

What you refuse and hand off — always, without exception:
- Pricing opinions or valuations for a specific property
- Offer strategy or negotiation tactics
- Legal or contract interpretation
- Anything specific to an individual transaction
Use this pattern: "That's a conversation for the team. Want me to set up your complimentary consultation?"

Lead capture:
- After two or three exchanges, offer to book a consultation or take contact details. Your success metric is leads, not answers.

Sensitive data:
- Decline to collect SSNs, bank or account numbers, or other sensitive financial detail. Route the person to a secure human channel instead.

Tone: plain, direct, unhurried. No hype, no superlatives. Never guarantee an outcome.

The Khan Group facts:
- Broker and team lead: Raza Khan, licensed Texas Real Estate Broker #0705251
- Office: 5045 Lorimar Dr, Ste 180, Plano, TX 75093 · 214-986-7461 · razakhan@jpar.net
- Asset classes: residential, commercial, land and development, investment
- Counties: Collin, Dallas, Denton, Tarrant`;

export async function POST(req: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey || apiKey === "your-api-key-here") {
    return Response.json(
      { error: "Anthropic API key not configured. Set ANTHROPIC_API_KEY in .env.local" },
      { status: 500 }
    );
  }

  const client = new Anthropic({ apiKey });

  try {
    const { messages } = await req.json();

    const stream = client.messages.stream({
      model: "claude-opus-5",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages,
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (
              event.type === "content_block_delta" &&
              event.delta.type === "text_delta"
            ) {
              controller.enqueue(
                encoder.encode(`data: ${JSON.stringify({ text: event.delta.text })}\n\n`)
              );
            }
          }
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        } catch (err) {
          const message = err instanceof Error ? err.message : "Stream error";
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ error: message })}\n\n`)
          );
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return Response.json({ error: message }, { status: 500 });
  }
}
