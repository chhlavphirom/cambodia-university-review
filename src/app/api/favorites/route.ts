
import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { createHmac, timingSafeEqual } from "crypto";

const prisma = new PrismaClient();

function getSessionId(request: Request): number | null {
  try {
    const cookie = request.headers
      .get("cookie")
      ?.split("; ")
      .find((item) => item.startsWith("cur_session="))
      ?.split("=")
      .slice(1)
      .join("=");

    if (!cookie) return null;

    const [payload, signature] = cookie.split(".");
    const secret = process.env.SESSION_SECRET;

    if (!payload || !signature || !secret) return null;

    const expected = createHmac("sha256", secret)
      .update(payload)
      .digest("base64url");

    const actualBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expected);

    if (
      actualBuffer.length !== expectedBuffer.length ||
      !timingSafeEqual(actualBuffer, expectedBuffer)
    ) {
      return null;
    }

    const session = JSON.parse(
      Buffer.from(payload, "base64url").toString()
    );

    if (
      !Number.isInteger(session.id) ||
      session.expiresAt < Date.now()
    ) {
      return null;
    }

    return session.id;
  } catch {
    return null;
  }
}

// Get user's favorite universities
export async function GET(request: Request) {
  try {
    const userId = getSessionId(request);

    if (!userId) {
      return NextResponse.json(
        { error: "Please sign in to view favorites." },
        { status: 401 }
      );
    }

    const favorites = await prisma.favorite.findMany({
      where: { userId },
      include: { university: true },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(favorites);
  } catch {
    return NextResponse.json(
      { error: "Could not load favorites." },
      { status: 500 }
    );
  }
}

// Add a university to favorites
export async function POST(request: Request) {
  try {
    const userId = getSessionId(request);

    if (!userId) {
      return NextResponse.json(
        { error: "Please sign in to save favorites." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const universityId = Number(body.universityId);

    if (!Number.isInteger(universityId) || universityId <= 0) {
      return NextResponse.json(
        { error: "Invalid university ID." },
        { status: 400 }
      );
    }

    const university = await prisma.university.findUnique({
      where: { id: universityId },
    });

    if (!university) {
      return NextResponse.json(
        { error: "University not found." },
        { status: 404 }
      );
    }

    const favorite = await prisma.favorite.upsert({
      where: {
        userId_universityId: {
          userId,
          universityId,
        },
      },
      update: {},
      create: {
        userId,
        universityId,
      },
    });

    return NextResponse.json(favorite, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Could not save favorite." },
      { status: 500 }
    );
  }
}

// Remove a university from favorites
export async function DELETE(request: Request) {
  try {
    const userId = getSessionId(request);

    if (!userId) {
      return NextResponse.json(
        { error: "Please sign in to manage favorites." },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const universityId = Number(searchParams.get("universityId"));

    if (!Number.isInteger(universityId) || universityId <= 0) {
      return NextResponse.json(
        { error: "Invalid university ID." },
        { status: 400 }
      );
    }

    await prisma.favorite.deleteMany({
      where: { userId, universityId },
    });

    return NextResponse.json({
      message: "Favorite removed successfully.",
    });
  } catch {
    return NextResponse.json(
      { error: "Could not remove favorite." },
      { status: 500 }
    );
  }
}
