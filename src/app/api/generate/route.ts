import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || "sk-48987c1a1dc246ecb1b52a01647e8b16",
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(req: NextRequest) {
  try {
    const { eventName, targetAudience, productService, boothSize, teamSize, budgetTier } =
      await req.json();

    const prompt = `You are an expert event marketing strategist. Generate a comprehensive trade show booth strategy based on:

- Event Name: ${eventName}
- Target Audience: ${targetAudience}
- Product/Service: ${productService}
- Booth Size: ${boothSize}
- Team Size: ${teamSize}
- Budget Tier: ${budgetTier}

Create a complete booth strategy document including:
1. Pre-Event Outreach Plan (who to contact before the event)
2. Booth Design & Layout Recommendations
3. Staffing Schedule & Roles (with shifts)
4. Lead Capture Forms & Qualification Criteria
5. Live Demo Flow (step-by-step)
6. Giveaway & Swag Recommendations (budget-appropriate)
7. Follow-up Sequence (post-event email sequence)
8. KPIs and Success Metrics

Format as a well-structured markdown document with clear sections, timelines, and actionable steps.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "You are an expert event marketing strategist specializing in trade shows and conferences. Create actionable, detailed booth strategies.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 2500,
    });

    const generatedContent =
      completion.choices[0]?.message?.content || "No output generated.";
    return NextResponse.json({ result: generatedContent });
  } catch (error: unknown) {
    console.error("Error generating trade show strategy:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate strategy" },
      { status: 500 }
    );
  }
}
