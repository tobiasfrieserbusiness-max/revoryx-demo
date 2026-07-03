import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { error } = await supabase
      .from("training_sessions")
      .insert({
        buyer_name: body.buyerName,
        buyer_company: body.buyerCompany,
        buyer_role: body.buyerRole,

        sales_name: body.salesName,
        sales_company: body.salesCompany,

        product: body.product,
        industry: body.industry,
        sales_goal: body.salesGoal,

        transcript: body.messages,
        evaluation: body.evaluation,
      });

    if (error) {
      throw error;
    }

    return Response.json({
      success: true,
    });
  } catch (error: any) {
    console.error(error);

    return Response.json(
      {
        success: false,
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
}