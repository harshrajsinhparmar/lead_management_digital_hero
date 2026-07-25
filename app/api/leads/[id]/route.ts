import { requireAuth } from "@/lib/auth-guard";
import prisma from "@/lib/prisma";
import { updateLeadStatusSchema, assignLeadSchema } from "@/lib/validations";
import { Prisma } from "@prisma/client";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
): Promise<Response> {
  try {
    const user = await requireAuth();
    const { id } = params;

    const lead = await prisma.lead.findUnique({
      where: { id },
      include: {
        assignee: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        notes: {
          orderBy: { createdAt: "desc" },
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
        },
        activities: {
          orderBy: { createdAt: "desc" },
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                role: true,
              },
            },
          },
        },
      },
    });

    if (!lead) {
      return Response.json({ error: "Lead not found" }, { status: 404 });
    }

    // Role guard: Member can only view their own assigned leads
    if (user.role === "MEMBER" && lead.assigneeId !== user.id) {
      return Response.json(
        { error: "Forbidden: You do not have permission to view this lead" },
        { status: 403 }
      );
    }

    return Response.json({ data: lead });
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error("[GET /api/leads/[id]]", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
): Promise<Response> {
  try {
    const user = await requireAuth();
    const { id } = params;

    const lead = await prisma.lead.findUnique({
      where: { id },
    });

    if (!lead) {
      return Response.json({ error: "Lead not found" }, { status: 404 });
    }

    // Role guard: Member can only update status of assigned leads
    if (user.role === "MEMBER" && lead.assigneeId !== user.id) {
      return Response.json(
        { error: "Forbidden: You do not have permission to update this lead" },
        { status: 403 }
      );
    }

    const body = await req.json();

    const statusUpdate = body.status
      ? updateLeadStatusSchema.safeParse({ status: body.status })
      : null;
    const assigneeUpdate =
      body.assigneeId !== undefined
        ? assignLeadSchema.safeParse({ assigneeId: body.assigneeId })
        : null;

    if (statusUpdate && !statusUpdate.success) {
      return Response.json({ error: "Invalid status" }, { status: 400 });
    }

    if (assigneeUpdate && !assigneeUpdate.success) {
      return Response.json({ error: "Invalid assignee" }, { status: 400 });
    }

    if (assigneeUpdate && user.role !== "ADMIN") {
      return Response.json(
        { error: "Forbidden: Only admins can assign leads" },
        { status: 403 }
      );
    }

    const updatedLead = await prisma.$transaction(async (tx) => {
      const updateData: Prisma.LeadUpdateInput = {};
      const logsToCreate: { action: string; details: string; userId: string | null }[] = [];

      if (statusUpdate && statusUpdate.data.status !== lead.status) {
        updateData.status = statusUpdate.data.status;
        logsToCreate.push({
          action: "STATUS_CHANGE",
          details: `Status updated from ${lead.status} to ${statusUpdate.data.status}`,
          userId: user.id,
        });
      }

      if (assigneeUpdate) {
        const newAssigneeId = assigneeUpdate.data.assigneeId;
        if (newAssigneeId !== lead.assigneeId) {
          updateData.assigneeId = newAssigneeId;

          if (newAssigneeId === null) {
            logsToCreate.push({
              action: "ASSIGNED",
              details: "Lead unassigned",
              userId: user.id,
            });
          } else {
            const assigneeUser = await tx.user.findUnique({
              where: { id: newAssigneeId },
            });
            if (!assigneeUser) {
              throw new Error("Assignee user not found");
            }
            logsToCreate.push({
              action: "ASSIGNED",
              details: `Assigned to ${assigneeUser.name || assigneeUser.email}`,
              userId: user.id,
            });
          }
        }
      }

      if (Object.keys(updateData).length === 0) {
        return lead;
      }

      const updated = await tx.lead.update({
        where: { id },
        data: updateData,
        include: {
          assignee: {
            select: { id: true, name: true, email: true, role: true },
          },
        },
      });

      for (const log of logsToCreate) {
        await tx.activityLog.create({
          data: {
            action: log.action,
            details: log.details,
            leadId: id,
            userId: log.userId,
          },
        });
      }

      return updated;
    });

    return Response.json({ data: updatedLead });
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (error instanceof Error && error.message === "Assignee user not found") {
      return Response.json({ error: "Assignee user not found" }, { status: 400 });
    }
    console.error("[PATCH /api/leads/[id]]", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
