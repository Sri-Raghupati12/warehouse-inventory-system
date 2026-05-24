import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {

  try {

    // AUTO RELEASE EXPIRED RESERVATIONS
    const expiredReservations =
      await prisma.reservation.findMany({
        where: {
          status: "PENDING",
          expiresAt: {
            lt: new Date(),
          },
        },
      });

    for (const reservation of expiredReservations) {

      const inventory =
        await prisma.inventory.findFirst({
          where: {
            productId: reservation.productId,
            warehouseId: reservation.warehouseId,
          },
        });

      if (inventory) {

        await prisma.inventory.update({
          where: {
            id: inventory.id,
          },
          data: {
            reservedStock: Math.max(
              inventory.reservedStock -
                reservation.quantity,
              0
            ),
          },
        });
      }

      await prisma.reservation.update({
        where: {
          id: reservation.id,
        },
        data: {
          status: "RELEASED",
        },
      });
    }

    // FETCH PRODUCTS
    const inventories =
      await prisma.inventory.findMany({
        include: {
          product: true,
          warehouse: true,
        },
      });

    const formattedData =
      inventories.map((item) => ({
        inventoryId: item.id,
        category: item.product.category,
        product: item.product.name,
        warehouse: item.warehouse.name,
        totalStock: item.totalStock,
        reservedStock: item.reservedStock,
        availableStock:
          item.totalStock -
          item.reservedStock,
      }));

    return NextResponse.json(formattedData);

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        error:
          "Failed to fetch products",
      },
      {
        status: 500,
      }
    );
  }
}