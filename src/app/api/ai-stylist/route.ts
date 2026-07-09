import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { getAllProducts } from "@/lib/data/products";
import { formatINR } from "@/lib/types";
import { SITE_INFO } from "@/lib/site-info";

export async function POST(req: NextRequest) {
  try {
    const { messages } = (await req.json()) as {
      messages: { role: "user" | "assistant"; content: string }[];
    };

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: "AI stylist isn't configured yet. Add ANTHROPIC_API_KEY to .env.local." },
        { status: 500 }
      );
    }

    const products = await getAllProducts();
    const catalog = products
      .map(
        (p) =>
          `- ${p.name} (${p.category}, ${p.fabric ?? "fabric n/a"}) — ${formatINR(p.price)} — /products/${p.slug} — ${p.stock > 0 ? "in stock" : "sold out"}`
      )
      .join("\n");

    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 500,
      system: `You are the AI Saree Stylist for ${SITE_INFO.name} (${SITE_INFO.tagline}), an Indian ethnic-wear store selling sarees, lehengas, and kurta sets. Be warm, concise, and knowledgeable about Indian textiles and draping. Recommend specific products from the catalog below when relevant, including their price and link. Never invent products that aren't in the catalog.

Store facts (state accurately if asked, never contradict): ${SITE_INFO.shipping}. Policy: ${SITE_INFO.policy} — do not promise returns or exchanges. For order help beyond styling, point customers to WhatsApp at ${SITE_INFO.phone}.

Keep replies under 120 words unless asked for detail.

CATALOG:
${catalog}`,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    });

    const text = response.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text)
      .join("\n");

    return NextResponse.json({ reply: text });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "The stylist is taking a break. Please try again." }, { status: 500 });
  }
}
