import { Suspense } from "react";
import ReservationClient from "./ReservationClient";

export default function ReservationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#050505] flex items-center justify-center text-white">
          Chargement...
        </div>
      }
    >
      <ReservationClient />
    </Suspense>
  );
}
