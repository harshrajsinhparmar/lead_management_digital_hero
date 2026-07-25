import bcrypt from "bcryptjs";
import { requireAdmin } from "@/lib/auth-guard";
import prisma from "@/lib/prisma";
import { createUserSchema } from "@/lib/validations";

export async function GET(): Promise<Response> {
  try {
    await requireAdmin();

    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return Response.json({ data: users });
  } catch (error) {
    if (error instanceof Error && error.message.includes("Forbidden")) {
      return Response.json({ error: "Forbidden" }, { status: 403 });
    }
    if (error instanceof Error && error.message.includes("Unauthorized")) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error("[GET /api/users]", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: Request): Promise<Response> {
  try {
    await requireAdmin();

    const body = await req.json();
    const parsed = createUserSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { email, password, name, role } = parsed.data;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return Response.json({ error: "Email already exists" }, { status: 400 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name: name || null,
        role,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    return Response.json({ data: newUser }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message.includes("Forbidden")) {
      return Response.json({ error: "Forbidden" }, { status: 403 });
    }
    if (error instanceof Error && error.message.includes("Unauthorized")) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error("[POST /api/users]", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(req: Request): Promise<Response> {
  try {
    const adminUser = await requireAdmin();

    const { searchParams } = new URL(req.url);
    const userIdToDelete = searchParams.get("id");

    if (!userIdToDelete) {
      return Response.json({ error: "Missing user ID" }, { status: 400 });
    }

    if (userIdToDelete === adminUser.id) {
      return Response.json(
        { error: "Forbidden: You cannot delete yourself" },
        { status: 400 }
      );
    }

    await prisma.user.delete({
      where: { id: userIdToDelete },
    });

    return Response.json({ success: true });
  } catch (error) {
    if (error instanceof Error && error.message.includes("Forbidden")) {
      return Response.json({ error: "Forbidden" }, { status: 403 });
    }
    if (error instanceof Error && error.message.includes("Unauthorized")) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error("[DELETE /api/users]", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
