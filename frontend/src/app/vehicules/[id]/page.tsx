import { Suspense } from "react";
import VehicleDetailClient from "./VehicleDetailClient";

export default async function VehiclePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    // On enveloppe le composant dans Suspense pour satisfaire Next.js
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#050505] flex items-center justify-center text-white">
          <div className="text-xl font-bold animate-pulse text-red-600">
            Chargement du véhicule...
          </div>
        </div>
      }
    >
      <VehicleContent params={params} />
    </Suspense>
  );
}

// Petit composant interne qui s'occupe de lire l'ID
async function VehicleContent({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return <VehicleDetailClient id={resolvedParams.id} />;
}
