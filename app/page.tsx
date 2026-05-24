"use client";

import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

interface Product {
  inventoryId: string;
  category: string;
  product: string;
  warehouse: string;
  totalStock: number;
  reservedStock: number;
  availableStock: number;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [selectedWarehouses, setSelectedWarehouses] = useState<
    Record<string, string>
  >({});

  async function fetchProducts() {
    try {
      const response = await fetch("/api/products");

      if (!response.ok) {
        console.log("API Error");
        return;
      }

      const data = await response.json();

      if (Array.isArray(data)) {
        setProducts(data);
      }
    } catch (error) {
      console.log("Fetch Error:", error);
    }
  }

  useEffect(() => {
    fetchProducts();

    const interval = setInterval(() => {
      fetchProducts();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // FILTERED PRODUCTS
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (p) =>
            p.category.toLowerCase() ===
            selectedCategory.toLowerCase()
        );

  // RESERVE PRODUCT
  async function reserveProduct(product: Product) {
    try {
      const warehouse =
        selectedWarehouses[product.inventoryId];

      if (!warehouse) {
        toast.error("Select Warehouse First");
        return;
      }

      const response = await fetch(
        "/api/reservations",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            inventoryId: product.inventoryId,
            warehouse,
          }),
        }
      );

      const data = await response.json();

      if (response.ok && data.id) {

        toast.success(
          "Reservation Created"
        );

        setTimeout(() => {
          window.location.href =
            `/checkout?reservationId=${data.id}`;
        }, 800);

      } else {

        toast.error(
          data.error ||
            "Reservation Failed"
        );

      }
    } catch (error) {
      console.log(error);

      toast.error("Server Error");
    }
  }

  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden px-8 py-8">

      {/* TOASTER */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#020817",
            color: "#22d3ee",
            border:
              "1px solid rgba(34,211,238,0.2)",
            boxShadow:
              "0 0 20px rgba(34,211,238,0.15)",
          },
        }}
      />

      {/* GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,200,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,200,0.06)_1px,transparent_1px)] bg-[size:72px_72px]" />

      {/* LIVE GLOW */}
      <div className="absolute top-[-120px] left-[-120px] w-[320px] h-[320px] bg-cyan-500/10 blur-[120px] rounded-full animate-pulse" />

      <div className="absolute bottom-[-120px] right-[-120px] w-[320px] h-[320px] bg-emerald-500/10 blur-[120px] rounded-full animate-pulse" />

      <div className="relative z-10">

        {/* HEADER */}
        <div className="mb-14">

          <p className="text-cyan-400 tracking-[0.3em] uppercase text-sm mb-4">
            AI Powered Inventory Monitoring
          </p>

          <h1 className="text-[58px] font-bold tracking-[-3px] leading-[0.95] mb-5">
            Smart Inventory
            <br />
            Reservation System
          </h1>

          <p className="text-gray-400 text-[20px] max-w-3xl leading-relaxed">
            Real-time warehouse inventory management with intelligent stock
            locking, reservation tracking and automated release system.
          </p>

        </div>

        {/* CATEGORY */}
        <div className="flex gap-4 mb-10 flex-wrap">

          {[
            "All",
            "Mobiles",
            "Cars",
            "Bikes",
            "Gaming",
          ].map((category) => (

            <button
              key={category}
              onClick={() =>
                setSelectedCategory(category)
              }
              className={`px-6 py-3 rounded-2xl border text-[18px] transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-cyan-400 text-black border-cyan-300 shadow-[0_0_25px_rgba(0,255,200,0.3)]"
                  : "border-cyan-500/20 text-white hover:border-cyan-400"
              }`}
            >
              {category}
            </button>

          ))}

        </div>

        {/* PRODUCTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">

          {filteredProducts.map((product) => (

            <div
              key={product.inventoryId}
              className="relative rounded-[34px] border border-cyan-500/20 bg-[#020817]/95 px-9 py-8 shadow-[0_0_20px_rgba(0,255,200,0.06)]"
            >

              {/* LIVE DOT */}
              <div className="absolute top-7 right-7 w-4 h-4 rounded-full bg-emerald-400 shadow-[0_0_15px_rgba(0,255,180,1)]" />

              {/* CATEGORY */}
              <p className="text-cyan-400 text-[15px] font-semibold mb-6">
                {product.category}
              </p>

              {/* PRODUCT */}
              <h2 className="text-[42px] font-bold tracking-[-2px] leading-[1.05] mb-5">
                {product.product}
              </h2>

              {/* WAREHOUSE */}
              <p className="text-gray-400 text-[18px] mb-10">
                {product.warehouse} Warehouse
              </p>

              {/* STOCK */}
              <div className="mb-8">

                <div className="flex justify-between items-center mb-4">

                  <span className="text-[18px] font-medium">
                    Available Stock
                  </span>

                  <span className="text-cyan-400 text-[18px] font-semibold">
                    {product.availableStock}
                  </span>

                </div>

                <div className="w-full h-5 bg-slate-800 rounded-full overflow-hidden">

                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full"
                    style={{
                      width: `${
                        (product.availableStock /
                          product.totalStock) *
                        100
                      }%`,
                    }}
                  />

                </div>

              </div>

              {/* STATS */}
              <div className="grid grid-cols-2 gap-5 mb-8">

                <div className="rounded-[28px] border border-cyan-500/20 px-6 py-5">

                  <p className="text-gray-400 text-[16px] mb-3">
                    Total
                  </p>

                  <h3 className="text-[44px] font-bold leading-none">
                    {product.totalStock}
                  </h3>

                </div>

                <div className="rounded-[28px] border border-cyan-500/20 px-6 py-5">

                  <p className="text-gray-400 text-[16px] mb-3">
                    Reserved
                  </p>

                  <h3 className="text-[44px] font-bold leading-none text-orange-400">
                    {product.reservedStock}
                  </h3>

                </div>

              </div>

              {/* SELECT */}
              <select
                value={
                  selectedWarehouses[
                    product.inventoryId
                  ] || ""
                }
                onChange={(e) =>
                  setSelectedWarehouses({
                    ...selectedWarehouses,
                    [product.inventoryId]:
                      e.target.value,
                  })
                }
                className="w-full bg-black/40 border border-cyan-500/20 rounded-[24px] px-6 py-5 text-[18px] mb-7"
              >

                <option value="">
                  Select Warehouse
                </option>

                {[
                  "Mumbai",
                  "Delhi",
                  "Bangalore",
                  "Chennai",
                  "Kolkata",
                ].map((warehouse) => (
                  <option
                    key={warehouse}
                    value={warehouse}
                  >
                    {warehouse}
                  </option>
                ))}

              </select>

              {/* BUTTON */}
              <button
                onClick={() =>
                  reserveProduct(product)
                }
                className="w-full py-5 rounded-[26px] bg-gradient-to-r from-cyan-400 to-emerald-400 text-black font-bold text-[22px] shadow-[0_0_25px_rgba(0,255,200,0.22)] hover:scale-[1.01] transition-all duration-300"
              >
                Reserve Now
              </button>

            </div>

          ))}

        </div>

      </div>

    </main>
  );
}