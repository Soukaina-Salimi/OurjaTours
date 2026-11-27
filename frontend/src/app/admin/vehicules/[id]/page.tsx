import { Suspense } from "react";
import VehicleAdminDetailsClient from "./VehicleAdminDetailsClient";

export default async function VehicleAdminDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#050505] text-white flex justify-center items-center">
          Chargement...
        </div>
      }
    >
      <VehicleContent params={params} />
    </Suspense>
  );
}

async function VehicleContent({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return <VehicleAdminDetailsClient id={resolvedParams.id} />;
}
