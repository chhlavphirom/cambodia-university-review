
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

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    if (searchParams.get("mine") === "true") {
      const userId = getSessionId(request);

      if (!userId) {
        return NextResponse.json(
          { error: "Please sign in to view your reviews." },
          { status: 401 }
        );
      }

      const reviews = await prisma.review.findMany({
        where: { userId },
        include: {
          university: {
            select: {
              name: true,
              shortName: true,
              logo: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
      });

      return NextResponse.json(reviews);
    }

    const universityId = Number(searchParams.get("universityId"));

    if (!Number.isInteger(universityId) || universityId <= 0) {
      return NextResponse.json(
        { error: "Invalid university ID" },
        { status: 400 }
      );
    }

    const reviews = await prisma.review.findMany({
      where: { universityId },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(reviews);
  } catch {
    return NextResponse.json(
      { error: "Could not load reviews" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const universityId = Number(body.universityId);
    const rating = Number(body.rating);
    const authorName = String(body.name ?? "").trim();
    const content = String(body.comment ?? "").trim();

    if (
      !Number.isInteger(universityId) ||
      universityId <= 0 ||
      !Number.isInteger(rating) ||
      rating < 1 ||
      rating > 5 ||
      !authorName ||
      authorName.length > 50 ||
      !content ||
      content.length > 1000
    ) {
      return NextResponse.json(
        { error: "Please check your review details" },
        { status: 400 }
      );
    }

    const university = await prisma.university.findUnique({
      where: { id: universityId },
    });

    if (!university) {
      return NextResponse.json(
        { error: "University not found" },
        { status: 404 }
      );
    }

    const userId = getSessionId(request);

    const review = await prisma.review.create({
      data: {
        authorName,
        rating,
        content,
        universityId,
        ...(userId ? { userId } : {}),
      },
    });

    return NextResponse.json(review, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Could not save review" },
      { status: 500 }
    );
  }
}
