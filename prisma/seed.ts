import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {

  // Warehouses

  const mumbai = await prisma.warehouse.create({
    data: {
      name: "Mumbai Warehouse",
    },
  });

  const delhi = await prisma.warehouse.create({
    data: {
      name: "Delhi Warehouse",
    },
  });

  const chennai = await prisma.warehouse.create({
    data: {
      name: "Chennai Warehouse",
    },
  });

  const bangalore = await prisma.warehouse.create({
    data: {
      name: "Bangalore Warehouse",
    },
  });

  const kolkata = await prisma.warehouse.create({
    data: {
      name: "Kolkata Warehouse",
    },
  });

  // Mobiles

  const iphone = await prisma.product.create({
    data: {
      name: "iPhone 15",
      category: "Mobiles",
    },
  });

  const samsung = await prisma.product.create({
    data: {
      name: "Samsung S24",
      category: "Mobiles",
    },
  });

  // Cars

  const tesla = await prisma.product.create({
    data: {
      name: "Tesla Model 3",
      category: "Cars",
    },
  });

  const bmw = await prisma.product.create({
    data: {
      name: "BMW X5",
      category: "Cars",
    },
  });

  // Bikes

  const r15 = await prisma.product.create({
    data: {
      name: "Yamaha R15",
      category: "Bikes",
    },
  });

  const ninja = await prisma.product.create({
    data: {
      name: "Kawasaki Ninja ZX6R",
      category: "Bikes",
    },
  });

  // Gaming

  const ps5 = await prisma.product.create({
    data: {
      name: "PlayStation 5",
      category: "Gaming",
    },
  });

  const xbox = await prisma.product.create({
    data: {
      name: "Xbox Series X",
      category: "Gaming",
    },
  });

  // Inventory

  await prisma.inventory.createMany({
    data: [

      // Mobiles

      {
        productId: iphone.id,
        warehouseId: mumbai.id,
        totalStock: 10,
        reservedStock: 0,
      },

      {
        productId: samsung.id,
        warehouseId: chennai.id,
        totalStock: 8,
        reservedStock: 0,
      },

      // Cars

      {
        productId: tesla.id,
        warehouseId: bangalore.id,
        totalStock: 3,
        reservedStock: 0,
      },

      {
        productId: bmw.id,
        warehouseId: delhi.id,
        totalStock: 4,
        reservedStock: 0,
      },

      // Bikes

      {
        productId: r15.id,
        warehouseId: kolkata.id,
        totalStock: 7,
        reservedStock: 0,
      },

      {
        productId: ninja.id,
        warehouseId: mumbai.id,
        totalStock: 2,
        reservedStock: 0,
      },

      // Gaming

      {
        productId: ps5.id,
        warehouseId: bangalore.id,
        totalStock: 6,
        reservedStock: 0,
      },

      {
        productId: xbox.id,
        warehouseId: chennai.id,
        totalStock: 5,
        reservedStock: 0,
      },
    ],
  });

  console.log("Seed data inserted");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });