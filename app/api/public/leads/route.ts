import prisma from "@/lib/prisma";
import { createLeadSchema } from "@/lib/validations";

export async function POST(req: Request): Promise<Response> {
  try {
    const body = await req.json();
    const parsed = createLeadSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { name, email, phone, company, message } = parsed.data;

    const result = await prisma.$transaction(async (tx) => {
      const lead = await tx.lead.create({
        data: {
          name,
          email,
          phone: phone || null,
          company: company || null,
          message: message || null,
          status: "NEW",
        },
      });

      await tx.activityLog.create({
        data: {
          action: "CREATED",
          details: "Lead submitted via public capture form",
          leadId: lead.id,
        },
      });

      return lead;
    });

    return Response.json({ data: result }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/public/leads]", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
