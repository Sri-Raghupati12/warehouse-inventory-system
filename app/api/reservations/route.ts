import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {

    const body = await req.json();

    const { inventoryId } = body;

    if (!inventoryId) {
      return NextResponse.json(
        {
          error: "Inventory ID required",
        },
        {
          status: 400,
        }
      );
    }

    // FIND INVENTORY
    const inventory = await prisma.inventory.findUnique({
      where: {
        id: inventoryId,
      },
    });

    if (!inventory) {
      return NextResponse.json(
        {
          error: "Inventory not found",
        },
        {
          status: 404,
        }
      );
    }

    // CHECK STOCK
    const available =
      inventory.totalStock - inventory.reservedStock;

    if (available <= 0) {
      return NextResponse.json(
        {
          error: "Out of stock",
        },
        {
          status: 400,
        }
      );
    }

    // UPDATE RESERVED STOCK
    await prisma.inventory.update({
      where: {
        id: inventoryId,
      },
      data: {
        reservedStock: inventory.reservedStock + 1,
      },
    });

    // CREATE RESERVATION
    const reservation = await prisma.reservation.create({
      data: {
        productId: inventory.productId,
        warehouseId: inventory.warehouseId,
        quantity: 1,
        status: "PENDING",
        expiresAt: new Date(Date.now() + 10 * 60 * 1000),
      },
    });

    return NextResponse.json(reservation);

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        error: "Reservation failed",
      },
      {
        status: 500,
      }
    );
  }
}