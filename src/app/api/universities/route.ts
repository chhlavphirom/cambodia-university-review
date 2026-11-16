
import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const universities = await prisma.university.findMany({
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        shortName: true,
        location: true,
        foundingYear: true,
        type: true,
        logo: true,
        description: true,
        website: true,
        tuitionFee: true,
        majors: true,
        admissionRequirements: true,
        contactEmail: true,
        contactPhone: true,
      },
    });

    const result = universities.map((university) => ({
      ...university,
      type: university.type === "PUBLIC" ? "Public" : "Private",
    }));

    return NextResponse.json(result);
  } catch (error) {
    console.error("Universities API error:", error);

    return NextResponse.json(
      { message: "Failed to load universities." },
      { status: 500 }
    );
  }
}


