
import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { createHmac, timingSafeEqual } from "crypto";

const prisma = new PrismaClient();

function parseList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .filter((item): item is string => typeof item === "string")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  if (typeof value === "string") {
    return value
      .split(/\r?\n/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    // Verify admin session
    const token = request.cookies.get("cur_session")?.value;
    const secret = process.env.SESSION_SECRET;

    if (!token || !secret) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const [payload, signature] = token.split(".");

    if (!payload || !signature) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const expectedSignature = createHmac("sha256", secret)
      .update(payload)
      .digest("base64url");

    const actual = Buffer.from(signature);
    const expected = Buffer.from(expectedSignature);

    if (
      actual.length !== expected.length ||
      !timingSafeEqual(actual, expected)
    ) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const session = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    );

    if (!session.id || session.expiresAt < Date.now()) {
      return NextResponse.json({ message: "Session expired" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.id },
      select: { role: true },
    });

    if (!user || user.role !== "ADMIN") {
      return NextResponse.json(
        { message: "Admin access required" },
        { status: 403 }
      );
    }

    // Get university ID
    const { id } = await context.params;
    const universityId = Number(id);

    if (!Number.isInteger(universityId) || universityId <= 0) {
      return NextResponse.json(
        { message: "Invalid university ID" },
        { status: 400 }
      );
    }

    // Read updated information
    const body = await request.json();

    const {
      name,
      shortName,
      location,
      type,
      description,
      foundingYear,
      website,
      tuitionFee,
      majors,
      admissionRequirements,
      contactEmail,
      contactPhone,
    } = body;

    if (
      typeof name !== "string" || !name.trim() ||
      typeof shortName !== "string" || !shortName.trim() ||
      typeof location !== "string" || !location.trim() ||
      !["PUBLIC", "PRIVATE"].includes(type) ||
      typeof description !== "string" || !description.trim()
    ) {
      return NextResponse.json(
        { message: "Please provide all required information." },
        { status: 400 }
      );
    }

    // Validate founding year
    let parsedYear: number | null = null;

    if (foundingYear !== "" && foundingYear !== null && foundingYear !== undefined) {
      parsedYear = Number(foundingYear);

      if (!Number.isInteger(parsedYear) || parsedYear <= 0) {
        return NextResponse.json(
          { message: "Please enter a valid founding year." },
          { status: 400 }
        );
      }
    }

    // Update university
    const university = await prisma.university.update({
      where: { id: universityId },
      data: {
        name: name.trim(),
        shortName: shortName.trim(),
        location: location.trim(),
        type,
        description: description.trim(),
        foundingYear: parsedYear,
        website: typeof website === "string" && website.trim() ? website.trim() : null,
        tuitionFee: typeof tuitionFee === "string" && tuitionFee.trim() ? tuitionFee.trim() : null,
        majors: parseList(majors),
        admissionRequirements: parseList(admissionRequirements),
        contactEmail: typeof contactEmail === "string" && contactEmail.trim() ? contactEmail.trim() : null,
        contactPhone: typeof contactPhone === "string" && contactPhone.trim() ? contactPhone.trim() : null,
      },
    });

    return NextResponse.json({
      message: "University updated successfully!",
      university,
    });
  } catch (error) {
    console.error("Edit university error:", error);

    return NextResponse.json(
      { message: "Failed to update university." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const token = request.cookies.get("cur_session")?.value;
    const secret = process.env.SESSION_SECRET;

    if (!token || !secret) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const [payload, signature] = token.split(".");

    if (!payload || !signature) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const expectedSignature = createHmac("sha256", secret)
      .update(payload)
      .digest("base64url");

    const actual = Buffer.from(signature);
    const expected = Buffer.from(expectedSignature);

    if (
      actual.length !== expected.length ||
      !timingSafeEqual(actual, expected)
    ) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const session = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    );

    if (!session.id || session.expiresAt < Date.now()) {
      return NextResponse.json({ message: "Session expired" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.id },
      select: { role: true },
    });

    if (!user || user.role !== "ADMIN") {
      return NextResponse.json(
        { message: "Admin access required" },
        { status: 403 }
      );
    }

    const { id } = await context.params;
    const universityId = Number(id);

    if (!Number.isInteger(universityId) || universityId <= 0) {
      return NextResponse.json(
        { message: "Invalid university ID" },
        { status: 400 }
      );
    }

    await prisma.university.delete({
      where: { id: universityId },
    });

    return NextResponse.json({
      message: "University deleted successfully!",
    });
  } catch (error) {
    console.error("Delete university error:", error);

    return NextResponse.json(
      { message: "Failed to delete university." },
      { status: 500 }
    );
  }
}
