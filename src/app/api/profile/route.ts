
import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { createHmac, timingSafeEqual } from "crypto";

const prisma = new PrismaClient();

export async function PUT(request: Request) {
  try {
    const cookie = request.headers
      .get("cookie")
      ?.split("; ")
      .find((item) => item.startsWith("cur_session="))
      ?.split("=")
      .slice(1)
      .join("=");

    if (!cookie) {
      return NextResponse.json(
        { error: "Please sign in first." },
        { status: 401 }
      );
    }

    const [payload, signature] = cookie.split(".");
    const secret = process.env.SESSION_SECRET;

    if (!payload || !signature || !secret) {
      return NextResponse.json(
        { error: "Invalid session." },
        { status: 401 }
      );
    }

    const expectedSignature = createHmac("sha256", secret)
      .update(payload)
      .digest("base64url");

    const actualBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expectedSignature);

    if (
      actualBuffer.length !== expectedBuffer.length ||
      !timingSafeEqual(actualBuffer, expectedBuffer)
    ) {
      return NextResponse.json(
        { error: "Invalid session." },
        { status: 401 }
      );
    }

    const session = JSON.parse(
      Buffer.from(payload, "base64url").toString()
    );

    if (!session.id || session.expiresAt < Date.now()) {
      return NextResponse.json(
        { error: "Session expired. Please sign in again." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    if (name.length > 50) {
      return NextResponse.json(
        { error: "Name must be 50 characters or fewer." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser && existingUser.id !== session.id) {
      return NextResponse.json(
        { error: "This email is already in use." },
        { status: 409 }
      );
    }

    const updatedUser = await prisma.user.update({
      where: { id: session.id },
      data: { name, email },
    });

    const newSession = {
      ...session,
      email: updatedUser.email,
    };

    const newPayload = Buffer.from(
      JSON.stringify(newSession)
    ).toString("base64url");

    const newSignature = createHmac("sha256", secret)
      .update(newPayload)
      .digest("base64url");

    const response = NextResponse.json({
      message: "Profile updated successfully.",
      user: {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
      },
    });

    response.cookies.set(
      "cur_session",
      `${newPayload}.${newSignature}`,
      {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      }
    );

    return response;
  } catch (error) {
    console.error("Profile update error:", error);

    return NextResponse.json(
      { error: "Could not update profile. Please try again." },
      { status: 500 }
    );
  }
}
