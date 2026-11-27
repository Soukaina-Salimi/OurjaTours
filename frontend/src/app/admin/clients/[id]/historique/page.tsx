import { Suspense } from "react";
import ClientHistoryClient from "./ClientHistoryClient";

export default async function ClientHistoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center">
          Chargement...
        </div>
      }
    >
      <HistoryContent params={params} />
    </Suspense>
  );
}

async function HistoryContent({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return <ClientHistoryClient id={resolvedParams.id} />;
}
