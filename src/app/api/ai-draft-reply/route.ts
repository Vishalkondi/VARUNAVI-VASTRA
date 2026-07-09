import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { isAdminRequest } from "@/lib/supabase/require-admin";
import { SITE_INFO } from "@/lib/site-info";

export async function POST(req: NextRequest) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Admin sign-in required." }, { status: 401 });
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: "Add ANTHROPIC_API_KEY to .env.local to use AI reply drafting." },
      { status: 500 }
    );
  }

  try {
    const { name, message, occasion, budget } = (await req.json()) as {
      name: string;
      message: string;
      occasion?: string | null;
      budget?: string | null;
    };

    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 250,
      system: `You draft warm, concise WhatsApp reply messages on behalf of ${SITE_INFO.name}, an Indian ethnic-wear store, to customers who submitted an enquiry. Address them by name, acknowledge their specific request, ask one clarifying question if genuinely needed, and close naturally. Keep it under 80 words, no markdown, sounds like a real person typing on WhatsApp, not a template.`,
      messages: [
        {
          role: "user",
          content: `Customer name: ${name}\nOccasion: ${occasion ?? "not specified"}\nBudget: ${budget ?? "not specified"}\nMessage: ${message}\n\nDraft the reply.`,
        },
      ],
    });

    const text = response.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text.trim())
      .join(" ");

    return NextResponse.json({ reply: text });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not draft a reply. Please try again." }, { status: 500 });
  }
}
