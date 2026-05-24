"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const reservationId = searchParams.get("reservationId");

  const [timeLeft, setTimeLeft] = useState(600);

  useEffect(() => {
    if (!reservationId) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleRelease();
          clearInterval(timer);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [reservationId]);

  const handleConfirm = async () => {
    try {
      const res = await fetch(
        `/api/reservations/${reservationId}/confirm`,
        {
          method: "POST",
        }
      );

      if (!res.ok) {
        throw new Error("Confirmation failed");
      }

      alert("Reservation confirmed!");

      router.push("/");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Failed to confirm reservation");
    }
  };

  const handleRelease = async () => {
    try {
      await fetch(
        `/api/reservations/${reservationId}/release`,
        {
          method: "POST",
        }
      );

      alert("Reservation released");

      router.push("/");
      router.refresh();
    } catch (error) {
      console.error(error);
    }
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-cyan-500/30 bg-zinc-950 p-8 shadow-[0_0_40px_rgba(0,255,255,0.15)]">
        <h1 className="text-3xl font-bold text-cyan-400 mb-6 text-center">
          Checkout
        </h1>

        <div className="mb-6 text-center">
          <p className="text-zinc-400 mb-2">
            Reservation expires in:
          </p>

          <div className="text-4xl font-bold text-emerald-400">
            {minutes}:{seconds.toString().padStart(2, "0")}
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={handleConfirm}
            className="flex-1 rounded-xl bg-emerald-500 py-3 font-semibold text-black transition hover:bg-emerald-400"
          >
            Confirm
          </button>

          <button
            onClick={handleRelease}
            className="flex-1 rounded-xl border border-red-500 py-3 font-semibold text-red-400 transition hover:bg-red-500 hover:text-white"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-black flex items-center justify-center text-cyan-400">
          Loading checkout...
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}