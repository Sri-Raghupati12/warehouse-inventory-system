import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const reservation = await prisma.reservation.findUnique({
      where: {
        id,
      },
    });

    if (!reservation) {
      return NextResponse.json(
        {
          error: "Reservation not found",
        },
        {
          status: 404,
        }
      );
    }

    const inventory = await prisma.inventory.findUnique({
      where: {
        id: reservation.productId,
      },
    });

    if (inventory) {
      await prisma.inventory.update({
        where: {
          id: inventory.id,
        },
        data: {
          reservedStock: Math.max(inventory.reservedStock - 1, 0),
        },
      });
    }

    await prisma.reservation.update({
      where: {
        id,
      },
      data: {
        status: "RELEASED",
      },
    });

    return NextResponse.json({
      success: true,
    });

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        error: "Server Error",
      },
      {
        status: 500,
      }
    );
  }
}