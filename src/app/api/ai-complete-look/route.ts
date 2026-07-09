import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { getAllProducts, getProductBySlug } from "@/lib/data/products";
import { formatINR } from "@/lib/types";
import { SITE_INFO } from "@/lib/site-info";

export async function POST(req: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: "AI styling isn't configured yet. Add ANTHROPIC_API_KEY to .env.local." },
      { status: 500 }
    );
  }

  try {
    const { slug } = (await req.json()) as { slug: string };
    const product = await getProductBySlug(slug);
    if (!product) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    const all = await getAllProducts();
    const others = all.filter((p) => p.id !== product.id);
    const catalog = others
      .map((p) => `- ${p.name} (${p.category}, ${p.fabric ?? "n/a"}) — ${formatINR(p.price)} — /products/${p.slug}`)
      .join("\n");

    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 300,
      system: `You are the styling assistant for ${SITE_INFO.name}. Given one saree/outfit the customer is viewing, write a short "Complete the Look" suggestion: 2-3 sentences on how to style it (blouse color, jewelry, occasion), then recommend exactly one complementary item from the catalog below by name with its link, explaining briefly why it pairs well. If nothing pairs well, say so honestly rather than forcing a match. Never invent products. Respond in plain text, no markdown headers.

CATALOG (excluding the item being viewed):
${catalog}`,
      messages: [
        {
          role: "user",
          content: `The customer is viewing: ${product.name} (${product.category}, ${product.fabric ?? "n/a"}), priced at ${formatINR(product.price)}. ${product.description ?? ""}`,
        },
      ],
    });

    const text = response.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text)
      .join("\n");

    return NextResponse.json({ suggestion: text });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not load styling suggestions right now." }, { status: 500 });
  }
}
