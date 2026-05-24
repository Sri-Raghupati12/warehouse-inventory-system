"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Product {
  id: number;
  productName: string;
  category: string;
  warehouse: string;
  totalStock: number;
  reservedStock: number;
  availableStock: number;
}

export default function HomePage() {
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");

      const data = await res.json();

      setProducts(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();

    const interval = setInterval(() => {
      fetchProducts();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleReserve = async (
    inventoryId: number
  ) => {
    try {
      const res = await fetch(
        "/api/reservations",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            inventoryId,
            quantity: 1,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.error || "Reservation failed"
        );
      }

      router.push(
        `/checkout?reservationId=${data.id}`
      );
    } catch (error: any) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-10 text-center text-5xl font-bold text-cyan-400">
          Smart Inventory Reservation System
        </h1>

        {loading ? (
          <div className="text-center text-cyan-400">
            Loading...
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="rounded-2xl border border-cyan-500/20 bg-zinc-950 p-6 shadow-[0_0_30px_rgba(0,255,255,0.08)]"
              >
                <h2 className="mb-2 text-2xl font-bold text-cyan-300">
                  {product.productName}
                </h2>

                <p className="mb-1 text-zinc-400">
                  Category: {product.category}
                </p>

                <p className="mb-1 text-zinc-400">
                  Warehouse: {product.warehouse}
                </p>

                <p className="mb-1 text-emerald-400">
                  Available Stock:{" "}
                  {product.availableStock}
                </p>

                <p className="mb-6 text-yellow-400">
                  Reserved Stock:{" "}
                  {product.reservedStock}
                </p>

                <button
                  onClick={() =>
                    handleReserve(product.id)
                  }
                  disabled={
                    product.availableStock <= 0
                  }
                  className="w-full rounded-xl bg-cyan-500 py-3 font-semibold text-black transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Reserve
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}