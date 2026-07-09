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
      { error: "Add ANTHROPIC_API_KEY to .env.local to use AI generation." },
      { status: 500 }
    );
  }

  try {
    const { name, category, fabric } = (await req.json()) as {
      name: string;
      category?: string;
      fabric?: string;
    };

    if (!name?.trim()) {
      return NextResponse.json({ error: "Product name is required first." }, { status: 400 });
    }

    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 200,
      system: `You write short, evocative product descriptions for ${SITE_INFO.name}, an Indian ethnic-wear store. Style: warm, sensory, one to two sentences, no clichés like "timeless elegance" or "must-have". Mention the fabric/weave craft where relevant. Output only the description text, no preamble, no quotes.`,
      messages: [
        {
          role: "user",
          content: `Product name: ${name}\nCategory: ${category ?? "unspecified"}\nFabric: ${fabric ?? "unspecified"}\n\nWrite the description.`,
        },
      ],
    });

    const text = response.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text.trim())
      .join(" ");

    return NextResponse.json({ description: text });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not generate a description. Please try again." }, { status: 500 });
  }
}
