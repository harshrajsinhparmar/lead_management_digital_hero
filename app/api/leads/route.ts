import { requireAuth } from "@/lib/auth-guard";
import prisma from "@/lib/prisma";
import type { LeadStatus, Prisma } from "@prisma/client";

export async function GET(req: Request): Promise<Response> {
  try {
    const user = await requireAuth();

    const { searchParams } = new URL(req.url);
    const statusParam = searchParams.get("status");
    const assigneeIdParam = searchParams.get("assigneeId");
    const searchParam = searchParams.get("search");
    const pageParam = parseInt(searchParams.get("page") || "1", 10);
    const limitParam = parseInt(searchParams.get("limit") || "10", 10);

    const page = Math.max(1, pageParam);
    const limit = Math.min(100, Math.max(1, limitParam));
    const skip = (page - 1) * limit;

    const where: Prisma.LeadWhereInput = {};

    // Role-based visibility scoping
    if (user.role === "MEMBER") {
      where.assigneeId = user.id;
    } else if (assigneeIdParam) {
      if (assigneeIdParam === "unassigned") {
        where.assigneeId = null;
      } else {
        where.assigneeId = assigneeIdParam;
      }
    }

    // Status filter
    if (statusParam) {
      where.status = statusParam as LeadStatus;
    }

    // Search query filter (name, email, company)
    if (searchParam && searchParam.trim().length > 0) {
      const search = searchParam.trim();
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
        { company: { contains: search, mode: "insensitive" } },
      ];
    }

    const [total, leads] = await Promise.all([
      prisma.lead.count({ where }),
      prisma.lead.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
        include: {
          assignee: {
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
            },
          },
          _count: {
            select: {
              notes: true,
              activities: true,
            },
          },
        },
      }),
    ]);

    const totalPages = Math.ceil(total / limit) || 1;

    return Response.json({
      data: leads,
      pagination: {
        total,
        page,
        limit,
        totalPages,
      },
    });
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error("[GET /api/leads]", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
