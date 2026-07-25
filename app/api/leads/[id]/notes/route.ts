import { requireAuth } from "@/lib/auth-guard";
import prisma from "@/lib/prisma";
import { createNoteSchema } from "@/lib/validations";

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
): Promise<Response> {
  try {
    const user = await requireAuth();
    const { id: leadId } = params;

    const body = await req.json();
    const parsed = createNoteSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const lead = await prisma.lead.findUnique({
      where: { id: leadId },
    });

    if (!lead) {
      return Response.json({ error: "Lead not found" }, { status: 404 });
    }

    // Role guard: Member can only comment on their assigned leads
    if (user.role === "MEMBER" && lead.assigneeId !== user.id) {
      return Response.json(
        { error: "Forbidden: You do not have permission to add notes to this lead" },
        { status: 403 }
      );
    }

    const newNote = await prisma.$transaction(async (tx) => {
      const note = await tx.note.create({
        data: {
          content: parsed.data.content,
          leadId,
          authorId: user.id,
        },
        include: {
          author: {
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
            },
          },
        },
      });

      await tx.activityLog.create({
        data: {
          action: "NOTE_ADDED",
          details: `Added a note: "${parsed.data.content.substring(0, 60)}${
            parsed.data.content.length > 60 ? "..." : ""
          }"`,
          leadId,
          userId: user.id,
        },
      });

      return note;
    });

    return Response.json({ data: newNote }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error("[POST /api/leads/[id]/notes]", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
