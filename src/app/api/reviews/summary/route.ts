

import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const summaries = await prisma.review.groupBy({
      by: ["universityId"],
      _avg: {
        rating: true,
      },
      _count: {
        _all: true,
      },
    });

    const ratingGroups = await prisma.review.groupBy({
      by: ["universityId", "rating"],
      _count: {
        _all: true,
      },
    });

    const result = summaries.map((item) => {
      const breakdown = [1, 2, 3, 4, 5].map((star) => ({
        rating: star,
        count:
          ratingGroups.find(
            (group) =>
              group.universityId === item.universityId &&
              group.rating === star
          )?._count._all ?? 0,
      }));

      return {
        universityId: item.universityId,
        averageRating: item._avg.rating ?? 0,
        reviewCount: item._count._all,
        breakdown,
      };
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Rating summary error:", error);

    return NextResponse.json(
      { error: "Could not load ratings" },
      { status: 500 }
    );
  }
}

