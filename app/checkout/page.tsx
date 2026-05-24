"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function CheckoutPage() {

  const searchParams = useSearchParams();
  const router = useRouter();

  const id = searchParams.get("id");

  const [timeLeft, setTimeLeft] = useState(600);
  const [loading, setLoading] = useState(false);

  // TIMER
  useEffect(() => {

    if (!id) return;

    const interval = setInterval(() => {

      setTimeLeft((prev) => {

        if (prev <= 1) {

          releaseReservation();
          clearInterval(interval);
          return 0;
        }

        return prev - 1;
      });

    }, 1000);

    return () => clearInterval(interval);

  }, [id]);

  // RELEASE
  async function releaseReservation() {

    if (!id) return;

    try {

      await fetch(`/api/reservations/${id}/release`, {
        method: "POST",
      });

      alert("Reservation Released");

      router.push("/");

    } catch (error) {
      console.log(error);
    }
  }

  // CONFIRM
  async function confirmReservation() {

    if (!id) return;

    try {

      setLoading(true);

      const response = await fetch(
        `/api/reservations/${id}/confirm`,
        {
          method: "POST",
        }
      );

      const data = await response.json();

      if (response.ok) {

        alert("Reservation Confirmed");

        router.push("/");

      } else {

        alert(data.error || "Confirmation Failed");
      }

    } catch (error) {

      console.log(error);

      alert("Server Error");

    } finally {

      setLoading(false);
    }
  }

  // TIME FORMAT
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (

    <main className="min-h-screen bg-black text-white relative overflow-hidden px-8 py-10">

      {/* GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,200,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,200,0.05)_1px,transparent_1px)] bg-[size:72px_72px]" />

      <div className="relative z-10 max-w-3xl mx-auto">

        {/* HEADER */}
        <div className="mb-10">

          <button
            onClick={() => router.push("/")}
            className="text-cyan-400 mb-5"
          >
            ← Back to Inventory
          </button>

          <h1 className="text-[52px] font-bold tracking-[-2px] leading-none mb-4">
            Reservation Checkout
          </h1>

          <p className="text-gray-400 text-lg">
            Your selected inventory is temporarily locked.
            Complete confirmation before timer expires.
          </p>

        </div>

        {/* CARD */}
        <div className="rounded-[34px] border border-cyan-500/20 bg-[#020817]/95 p-10 shadow-[0_0_25px_rgba(0,255,200,0.08)]">

          {/* STATUS */}
          <div className="flex justify-between items-center mb-10">

            <div>

              <p className="text-gray-400 text-sm mb-2">
                Reservation Status
              </p>

              <h2 className="text-emerald-400 text-3xl font-bold">
                PENDING
              </h2>

            </div>

            <div className="w-5 h-5 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(0,255,180,1)]" />

          </div>

          {/* TIMER */}
          <div className="mb-12">

            <p className="text-gray-400 text-lg mb-5">
              Auto Release Timer
            </p>

            <div className="rounded-[28px] border border-cyan-500/20 p-10 bg-black/30 text-center">

              <div className="w-44 h-44 rounded-full border-[8px] border-cyan-400 mx-auto flex items-center justify-center shadow-[0_0_35px_rgba(0,255,200,0.25)] mb-8">

                <span className="text-5xl font-bold text-cyan-400">
                  {minutes}:{seconds.toString().padStart(2, "0")}
                </span>

              </div>

              <div className="w-full h-5 rounded-full bg-slate-800 overflow-hidden">

                <div
                  className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-1000"
                  style={{
                    width: `${(timeLeft / 600) * 100}%`,
                  }}
                />

              </div>

            </div>

          </div>

          {/* BUTTONS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* CONFIRM */}
            <button
              onClick={confirmReservation}
              disabled={loading}
              className="py-5 rounded-[24px] bg-gradient-to-r from-cyan-400 to-emerald-400 text-black font-bold text-[22px] shadow-[0_0_25px_rgba(0,255,200,0.22)] hover:scale-[1.01] transition-all duration-300"
            >
              {loading ? "Processing..." : "Confirm Reservation"}
            </button>

            {/* CANCEL */}
            <button
              onClick={releaseReservation}
              className="py-5 rounded-[24px] border border-red-500/30 text-red-400 font-bold text-[22px] hover:bg-red-500/10 transition-all duration-300"
            >
              Cancel Reservation
            </button>

          </div>

        </div>

      </div>

    </main>
  );
}