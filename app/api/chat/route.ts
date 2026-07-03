export const preferredRegion = "sin1";

import { buildGermanBuyerPrompt } from "@/lib/buyerBrain";
import { salesEvaluationSystemPrompt } from "@/lib/evaluationEngine";
import { generateAIResponse } from "@/lib/ai";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const history = body.history || [];

    const reply = await generateAIResponse([
      {
        role: "system",
        content: buildGermanBuyerPrompt({
          buyerCompany: body.buyerCompany,
          buyerRole: body.buyerRole,
          salesName: body.salesName,
          salesCompany: body.salesCompany,
          product: body.product,
          industry: body.industry,
          salesGoal: body.salesGoal,
        }),
      },
      ...history,
    ]);

    const transcriptText = (body.transcript || [])
      .map((msg: any) => {
        const speaker =
          msg.sender === "buyer" ? "Buyer" : "Sales Rep";

        return `${speaker}: ${msg.text}`;
      })
      .join("\n");

    const evaluationPrompt = `
Evaluate the full sales training session between a Chinese sales representative and a German industrial buyer.

Conversation transcript:

${transcriptText}

Most recent sales response:

"${body.message}"

Provide the evaluation in this exact format:

Confidence: X/10

Clarity: X/10

Trust Building: X/10

Risk Handling: X/10

European Buyer Fit: X/10

Trust Score: X/100

Buyer Emotion: skeptical / neutral / interested / frustrated / trusting

Main Weakness:
...

Best Improvement:
...

Better Example Answer:
...

Keep evaluation concise, practical and focused on improvement.
`;

    const evaluation = await generateAIResponse([
      {
        role: "system",
        content: salesEvaluationSystemPrompt,
      },
      {
        role: "user",
        content: evaluationPrompt,
      },
    ]);

    return Response.json({
      reply,
      evaluation,
    });
  } catch (error: any) {
    console.error(error);

    return Response.json(
      {
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
}