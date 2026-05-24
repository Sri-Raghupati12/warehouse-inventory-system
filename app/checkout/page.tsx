"use client";

import {
  Suspense,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  useRouter,
  useSearchParams,
} from "next/navigation";

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const reservationId = useMemo(
    () => searchParams.get("reservationId"),
    [searchParams]
  );

  const [timeLeft, setTimeLeft] = useState(600);

  useEffect(() => {
    if (!reservationId) return;

    const endTime = Date.now() + 600 * 1000;

    const interval = setInterval(() => {
      const remaining = Math.max(
        0,
        Math.floor((endTime - Date.now()) / 1000)
      );

      setTimeLeft(remaining);

      if (remaining <= 0) {
        clearInterval(interval);
        handleRelease(true);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [reservationId]);

  const handleConfirm = async () => {
    try {
      if (!reservationId) {
        alert("Reservation not found");
        return;
      }

      const res = await fetch(
        `/api/reservations/${reservationId}/confirm`,
        {
          method: "POST",
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.error || "Confirmation failed"
        );
      }

      alert("Reservation confirmed!");

      router.push("/");
      router.refresh();
    } catch (error: any) {
      console.error(error);
      alert(error.message);
    }
  };

  const handleRelease = async (
    auto = false
  ) => {
    try {
      if (!reservationId) return;

      const res = await fetch(
        `/api/reservations/${reservationId}/release`,
        {
          method: "POST",
        }
      );

      if (!res.ok) {
        throw new Error("Release failed");
      }

      if (auto) {
        alert("Reservation expired");
      } else {
        alert("Reservation cancelled");
      }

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
            Reservation expires in
          </p>

          <div className="text-5xl font-bold text-emerald-400">
            {minutes}:
            {seconds
              .toString()
              .padStart(2, "0")}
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
            onClick={() => handleRelease(false)}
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
          Loading...
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}