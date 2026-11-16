
import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { createHmac, timingSafeEqual, randomUUID } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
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

    // Read form data
    const formData = await request.formData();

    const name = formData.get("name");
    const shortName = formData.get("shortName");
    const location = formData.get("location");
    const type = formData.get("type");
    const description = formData.get("description");
    const logo = formData.get("logo");

    const foundingYearValue = formData.get("foundingYear");
    const website = formData.get("website");
    const tuitionFee = formData.get("tuitionFee");
    const majors = formData.get("majors");
    const admissionRequirements = formData.get("admissionRequirements");
    const contactEmail = formData.get("contactEmail");
    const contactPhone = formData.get("contactPhone");

    // Validate required fields
    if (
      typeof name !== "string" || !name.trim() ||
      typeof shortName !== "string" || !shortName.trim() ||
      typeof location !== "string" || !location.trim() ||
      typeof type !== "string" || !["PUBLIC", "PRIVATE"].includes(type) ||
      typeof description !== "string" || !description.trim()
    ) {
      return NextResponse.json(
        { message: "Please provide all required university information." },
        { status: 400 }
      );
    }

    // Validate founding year
    let foundingYear: number | null = null;

    if (typeof foundingYearValue === "string" && foundingYearValue.trim()) {
      foundingYear = Number(foundingYearValue);

      if (!Number.isInteger(foundingYear) || foundingYear <= 0) {
        return NextResponse.json(
          { message: "Please enter a valid founding year." },
          { status: 400 }
        );
      }
    }

    // Convert textarea values into arrays
    const majorsList =
      typeof majors === "string"
        ? majors.split(/\r?\n/).map((item) => item.trim()).filter(Boolean)
        : [];

    const requirementsList =
      typeof admissionRequirements === "string"
        ? admissionRequirements.split(/\r?\n/).map((item) => item.trim()).filter(Boolean)
        : [];

    // Save logo if an image was selected
    let logoPath: string | null = null;

    if (logo && typeof logo !== "string" && logo.size > 0) {
      const allowedTypes: Record<string, string> = {
        "image/png": ".png",
        "image/jpeg": ".jpg",
        "image/webp": ".webp",
      };

      const extension = allowedTypes[logo.type];

      if (!extension) {
        return NextResponse.json(
          { message: "Only PNG, JPG, and WebP images are allowed." },
          { status: 400 }
        );
      }

      if (logo.size > 2 * 1024 * 1024) {
        return NextResponse.json(
          { message: "Logo image must be smaller than 2 MB." },
          { status: 400 }
        );
      }

      const fileName = `${randomUUID()}${extension}`;
      const uploadDirectory = path.join(process.cwd(), "public", "universities");

      await mkdir(uploadDirectory, { recursive: true });

      const fileBuffer = Buffer.from(await logo.arrayBuffer());

      await writeFile(path.join(uploadDirectory, fileName), fileBuffer);

      logoPath = `/universities/${fileName}`;
    }

    // Create university
    const university = await prisma.university.create({
      data: {
        name: name.trim(),
        shortName: shortName.trim(),
        location: location.trim(),
        type: type as "PUBLIC" | "PRIVATE",
        description: description.trim(),
        logo: logoPath,
        foundingYear,
        website:
          typeof website === "string" && website.trim()
            ? website.trim()
            : null,
        tuitionFee:
          typeof tuitionFee === "string" && tuitionFee.trim()
            ? tuitionFee.trim()
            : null,
        majors: majorsList,
        admissionRequirements: requirementsList,
        contactEmail:
          typeof contactEmail === "string" && contactEmail.trim()
            ? contactEmail.trim()
            : null,
        contactPhone:
          typeof contactPhone === "string" && contactPhone.trim()
            ? contactPhone.trim()
            : null,
      },
    });

    return NextResponse.json(
      { message: "University added successfully!", university },
      { status: 201 }
    );
  } catch (error) {
    console.error("Add university error:", error);

    return NextResponse.json(
      { message: "Failed to add university." },
      { status: 500 }
    );
  }
}
