"use client";

import {
  Suspense,
  useEffect,
  useState,
} from "react";

import {
  useRouter,
  useSearchParams,
} from "next/navigation";

import toast, {
  Toaster,
} from "react-hot-toast";

function CheckoutContent() {
  const router = useRouter();

  const searchParams =
    useSearchParams();

  const reservationId =
    searchParams.get(
      "reservationId"
    );

  const [timeLeft, setTimeLeft] =
    useState(600);

  useEffect(() => {
    if (!reservationId) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleRelease(true);
          clearInterval(timer);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () =>
      clearInterval(timer);
  }, [reservationId]);

  const handleConfirm =
    async () => {
      try {
        const res = await fetch(
          `/api/reservations/${reservationId}/confirm`,
          {
            method: "POST",
          }
        );

        if (!res.ok) {
          throw new Error(
            "Confirmation failed"
          );
        }

        toast.success(
          "Reservation confirmed!"
        );

        setTimeout(() => {
          router.push("/");
          router.refresh();
        }, 1200);

      } catch (error) {
        console.error(error);

        toast.error(
          "Failed to confirm reservation"
        );
      }
    };

  const handleRelease =
    async (expired = false) => {
      try {
        await fetch(
          `/api/reservations/${reservationId}/release`,
          {
            method: "POST",
          }
        );

        if (expired) {
          toast(
            "Reservation expired"
          );
        } else {
          toast(
            "Reservation released"
          );
        }

        setTimeout(() => {
          router.push("/");
          router.refresh();
        }, 1200);

      } catch (error) {
        console.error(error);
      }
    };

  const minutes = Math.floor(
    timeLeft / 60
  );

  const seconds =
    timeLeft % 60;

  const progress =
    (timeLeft / 600) * 100;

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden px-4 py-10">

      {/* TOASTER */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background:
              "#020817",
            color: "#22d3ee",
            border:
              "1px solid rgba(34,211,238,0.2)",
            boxShadow:
              "0 0 20px rgba(34,211,238,0.15)",
          },
        }}
      />

      {/* LIVE GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,200,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,200,0.06)_1px,transparent_1px)] bg-[size:72px_72px]" />

      {/* LIVE GLOW */}
      <div className="absolute top-[-120px] left-[-120px] w-[320px] h-[320px] bg-cyan-500/10 blur-[120px] rounded-full animate-pulse" />

      <div className="absolute bottom-[-120px] right-[-120px] w-[320px] h-[320px] bg-emerald-500/10 blur-[120px] rounded-full animate-pulse" />

      <div className="relative z-10 max-w-3xl mx-auto">

        {/* TOP BAR */}
        <div className="flex items-center justify-between mb-10 text-sm text-zinc-500">

          <button
            onClick={() =>
              router.push("/")
            }
            className="flex items-center gap-2 hover:text-cyan-400 transition"
          >
            ← Back to Inventory
          </button>

          <p>
            Reservation expires after
            10 min
          </p>

        </div>

        {/* MAIN CARD */}
        <div className="rounded-[34px] border border-cyan-500/20 bg-[#020817]/95 p-8 shadow-[0_0_40px_rgba(0,255,255,0.08)]">

          {/* TITLE */}
          <h1 className="text-5xl font-bold text-cyan-400 mb-4 tracking-[-2px]">
            Checkout
          </h1>

          <p className="text-zinc-400 text-lg mb-10">
            Your inventory reservation
            is temporarily locked.
          </p>

          {/* DETAILS */}
          <div className="grid grid-cols-2 gap-6 mb-10">

            <div className="rounded-3xl border border-cyan-500/20 p-6 bg-black/20">

              <p className="text-zinc-500 mb-2">
                Reservation ID
              </p>

              <h2 className="text-xl font-semibold text-cyan-400 break-all">
                {reservationId}
              </h2>

            </div>

            <div className="rounded-3xl border border-cyan-500/20 p-6 bg-black/20">

              <p className="text-zinc-500 mb-2">
                Status
              </p>

              <h2 className="text-xl font-semibold text-emerald-400">
                Reserved
              </h2>

            </div>

          </div>

          {/* TIMER */}
          <div className="rounded-3xl border border-cyan-500/30 bg-black/20 p-8 mb-10">

            <p className="text-zinc-500 mb-4">
              Reservation expires in
            </p>

            {/* TIMER CIRCLE */}
            <div className="text-center mb-8">

              <div className="inline-flex items-center justify-center w-36 h-36 rounded-full border-[6px] border-cyan-400 shadow-[0_0_30px_rgba(0,255,255,0.3)]">

                <div className="text-5xl font-bold text-emerald-400">
                  {minutes}:
                  {seconds
                    .toString()
                    .padStart(
                      2,
                      "0"
                    )}
                </div>

              </div>

            </div>

            {/* PROGRESS */}
            <div className="mb-3">

              <div className="w-full h-3 rounded-full bg-zinc-800 overflow-hidden">

                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-1000"
                  style={{
                    width: `${progress}%`,
                  }}
                />

              </div>

            </div>

            <div className="flex justify-between text-sm text-zinc-500">
              <span>0:00</span>
              <span>10:00</span>
            </div>

          </div>

          {/* BUTTONS */}
          <div className="flex gap-5 mb-10">

            <button
              onClick={
                handleConfirm
              }
              className="flex-1 rounded-[26px] bg-gradient-to-r from-cyan-400 to-emerald-400 py-5 text-black font-bold text-xl shadow-[0_0_25px_rgba(0,255,200,0.22)] hover:scale-[1.01] transition-all duration-300"
            >
              Confirm Purchase
            </button>

            <button
              onClick={() =>
                handleRelease(
                  false
                )
              }
              className="flex-1 rounded-[26px] border border-red-500/40 py-5 text-red-400 font-bold text-xl hover:bg-red-500 hover:text-white transition-all duration-300"
            >
              Cancel Hold
            </button>

          </div>

          {/* INFO */}
          <div className="rounded-3xl border border-cyan-500/20 bg-black/20 p-6">

            <h3 className="text-lg font-semibold text-cyan-400 mb-3">
              How this works
            </h3>

            <p className="text-zinc-500 leading-relaxed">
              This reservation
              temporarily locks
              inventory stock for
              10 minutes. If payment
              is not confirmed before
              the timer expires, the
              reserved stock is
              automatically released
              back into inventory.
            </p>

          </div>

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