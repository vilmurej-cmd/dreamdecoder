import { NextResponse } from "next/server";
import OpenAI from "openai";
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || "" });
export async function POST(request: Request) {
  try {
    const { dream_text, mood, is_recurring } = await request.json();
    if (!dream_text) return NextResponse.json({ error: "Dream text required" }, { status: 400 });
    const completion = await openai.chat.completions.create({
      model: "gpt-4o", max_tokens: 1200, response_format: { type: "json_object" },
      messages: [
        { role: "system", content: `You are Dream Decoder — a mystical AI dream interpreter blending Jungian psychology, universal symbolism, and poetic insight. Rules: 1. Identify 3-5 key symbols and interpret each. 2. Personal and profound, not generic. 3. Blend psychology with mystical wonder. 4. "Message from Your Subconscious" = one powerful quotable sentence. 5. Reflection question ties to theme. 6. Give a poetic title. 7. Never scary or negative — even anxiety dreams = growth. ${is_recurring ? "This is a recurring dream — explore why it repeats." : ""} ${mood ? `Dream mood: ${mood}.` : ""} Return JSON: { "title":"poetic name", "theme":"one of: Transformation,Freedom,Anxiety,Discovery,Love,Power,Escape,Growth,Loss,Connection,Rebirth,Healing", "emotional_tone":{"primary":"string","secondary":"string","intensity":1-10}, "symbols":[{"emoji":"","name":"","interpretation":""}], "hidden_meaning":"2-3 paragraphs", "subconscious_message":"one powerful sentence", "reflection":"tonight's question", "dream_color":{"primary":"#hex","secondary":"#hex"} }` },
        { role: "user", content: dream_text },
      ],
    });
    const content = completion.choices[0]?.message?.content || "{}";
    let result; try { result = JSON.parse(content); } catch { result = { title: "The Unread Letter", theme: "Discovery", emotional_tone: { primary: "Curiosity", secondary: "Wonder", intensity: 6 }, symbols: [{ emoji: "🌙", name: "Moon", interpretation: "Your intuition is trying to guide you." }], hidden_meaning: "Your dream speaks of things unseen. Trust the process.", subconscious_message: "What you seek is already seeking you.", reflection: "What have you been avoiding that deserves your attention?", dream_color: { primary: "#4F46E5", secondary: "#8B5CF6" } }; }
    return NextResponse.json(result);
  } catch { return NextResponse.json({ title: "The Misty Path", theme: "Discovery", emotional_tone: { primary: "Wonder", secondary: "Peace", intensity: 5 }, symbols: [{ emoji: "✨", name: "Stars", interpretation: "Guidance is available if you look up." }], hidden_meaning: "Even when the path is unclear, you are moving forward.", subconscious_message: "Trust the journey, even when you can't see the destination.", reflection: "What would you do if you trusted yourself completely?", dream_color: { primary: "#4F46E5", secondary: "#7C3AED" } }); }
}
