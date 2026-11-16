
import { NextRequest, NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function verifyAdmin(request: NextRequest) {
  const token = request.cookies.get("cur_session")?.value;
  const secret = process.env.SESSION_SECRET;

  if (!token || !secret) return false;

  const [payload, signature] = token.split(".");

  if (!payload || !signature) return false;

  const expectedSignature = createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");

  const actual = Buffer.from(signature);
  const expected = Buffer.from(expectedSignature);

  if (
    actual.length !== expected.length ||
    !timingSafeEqual(actual, expected)
  ) {
    return false;
  }

  try {
    const session = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    );

    if (!session.id || session.expiresAt < Date.now()) {
      return false;
    }

    const user = await prisma.user.findUnique({
      where: { id: session.id },
      select: { role: true },
    });

    return user?.role === "ADMIN";
  } catch {
    return false;
  }
}

export async function GET(request: NextRequest) {
  try {
    const isAdmin = await verifyAdmin(request);

    if (!isAdmin) {
      return NextResponse.json(
        { message: "Access denied. Admin only." },
        { status: 403 }
      );
    }

    const [
      totalUniversities,
      totalUsers,
      totalReviews,
      totalFavorites,
    ] = await Promise.all([
      prisma.university.count(),
      prisma.user.count(),
      prisma.review.count(),
      prisma.favorite.count(),
    ]);

    return NextResponse.json({
      totalUniversities,
      totalUsers,
      totalReviews,
      totalFavorites,
    });
  } catch (error) {
    console.error("Admin stats error:", error);

    return NextResponse.json(
      { message: "Failed to load dashboard statistics." },
      { status: 500 }
    );
  }
}

