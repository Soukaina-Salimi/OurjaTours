import { Suspense } from "react";
import EditVehicleClient from "./EditVehicleClient";

export default async function EditVehiclePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#050505] text-white flex justify-center items-center">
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

// Ce petit composant récupère l'ID et le passe au composant Client
async function VehicleContent({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return <EditVehicleClient id={resolvedParams.id} />;
}
