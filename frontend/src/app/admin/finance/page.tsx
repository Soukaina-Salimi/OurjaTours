"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// --- ICONES ---
const LayoutDashboard = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <rect width="7" height="9" x="3" y="3" rx="1" />
    <rect width="7" height="5" x="14" y="3" rx="1" />
    <rect width="7" height="9" x="14" y="12" rx="1" />
    <rect width="7" height="5" x="3" y="16" rx="1" />
  </svg>
);
const CarIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M5 17h14M16 17v-4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v4h2m12 0a2 2 0 1 0 4 0m-4 0a2 2 0 1 1-4 0m-4 0h8M6 13v4m8-8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v4" />
  </svg>
);
const CalendarIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />
  </svg>
);
const UsersIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 0 0 7.75" />
  </svg>
);
const FileTextIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" x2="8" y1="13" y2="13" />
    <line x1="16" x2="8" y1="17" y2="17" />
    <line x1="10" x2="8" y1="9" y2="9" />
  </svg>
);
const WrenchIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);
const DollarIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <line x1="12" x2="12" y1="2" y2="22" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);
const SettingsIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);
const LogOut = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" x2="9" y1="12" y2="12" />
  </svg>
);
const DownloadIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" x2="12" y1="15" y2="3" />
  </svg>
);
const PlusIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M5 12h14M12 5v14" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const CheckCircle = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);
const CloseIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <line x1="18" x2="6" y1="6" y2="18" />
    <line x1="6" x2="18" y1="6" y2="18" />
  </svg>
);

export default function AdminFinancePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Factures");
  const [data, setData] = useState<any>({
    invoices: [],
    payments: [],
    expenses: [],
    eligibleReservations: [], // <-- Ajout ici
    kpis: { revenue: 0, expenses: 0, profit: 0 },
  });
  const [isLoading, setIsLoading] = useState(true);

  // Modales
  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);

  // Données pour la modal de paiement
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);

  const fetchFinanceData = async () => {
    const token = localStorage.getItem("auth_token");
    if (!token) {
      router.push("/connexion");
      return;
    }
    try {
      const res = await fetch("/api/admin/finance", {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });
      const json = await res.json();
      if (json.success) setData(json.data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchFinanceData();
  }, [router]);

  const handleLogout = async () => {
    const token = localStorage.getItem("auth_token");
    try {
      if (token)
        await fetch("/api/logout", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });
    } catch (error) {
      console.error(error);
    } finally {
      localStorage.clear();
      window.location.href = "/connexion";
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };
  // Fonction pour télécharger le PDF
  const handleDownloadPdf = async (
    invoiceId: number,
    invoiceNumber: string,
  ) => {
    const token = localStorage.getItem("auth_token");
    try {
      const res = await fetch(`/api/admin/finance/invoices/${invoiceId}/pdf`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        // On transforme la réponse en fichier (Blob)
        const blob = await res.blob();
        // On crée un lien invisible pour forcer le téléchargement
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Facture-${invoiceNumber}.pdf`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
      } else {
        alert("Erreur lors de la génération du PDF.");
      }
    } catch (err) {
      console.error(err);
      alert("Erreur de connexion au serveur.");
    }
  };
  return (
    <main className="h-screen w-full bg-[#050505] text-white font-sans overflow-hidden flex flex-col relative">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-red-600/5 rounded-full blur-[200px]"></div>
      </div>

      <nav className="flex-shrink-0 w-full z-50 bg-[#050505]/80 backdrop-blur-xl border-b border-white/5 h-16 flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center group">
            <img
              src="/logo.png"
              alt="Ourja Tours"
              className="h-10 w-auto object-contain brightness-0 invert"
            />
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-gray-400">Bonjour, Admin</span>
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold border border-white/20">
            A
          </div>
        </div>
      </nav>

      <div className="flex flex-1 overflow-hidden relative z-10">
        <aside className="w-64 flex-shrink-0 border-r border-white/5 bg-[#050505]/40 hidden lg:flex flex-col h-[calc(100vh-4rem)]">
          <div className="flex-1 overflow-y-auto scrollbar-hide p-4 pt-6">
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-4 mb-2">
              Menu Principal
            </p>
            {[
              {
                name: "Tableau de bord",
                icon: <LayoutDashboard />,
                link: "/admin/dashboard",
              },
              {
                name: "Véhicules",
                icon: <CarIcon />,
                link: "/admin/vehicules",
              },
              {
                name: "Réservations",
                icon: <CalendarIcon />,
                link: "/admin/reservations",
              },
              { name: "Clients", icon: <UsersIcon />, link: "/admin/clients" },
              {
                name: "Contrats & Départs",
                icon: <FileTextIcon />,
                link: "/admin/contrats",
              },
              {
                name: "Maintenance",
                icon: <WrenchIcon />,
                link: "/admin/maintenance",
              },
              { name: "Finance", icon: <DollarIcon />, link: "/admin/finance" },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.link}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${item.name === "Finance" ? "bg-red-600 text-white shadow-lg shadow-red-600/20" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
              >
                {item.icon} {item.name}
              </Link>
            ))}
          </div>
          <div className="p-4 border-t border-white/10 bg-[#050505]/80">
            <Link
              href="/admin/parametres"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white hover:bg-white/5 transition-all"
            >
              <SettingsIcon /> Paramètres
            </Link>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-red-600 transition-all mt-1"
            >
              <LogOut /> Déconnexion
            </button>
          </div>
        </aside>

        <div className="flex-1 overflow-y-auto p-6 md:p-10 scrollbar-hide">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-1">
                Finance & Comptabilité
              </h1>
              <p className="text-gray-400 text-sm font-light">
                Suivez vos revenus, dépenses et factures.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setIsInvoiceModalOpen(true)}
                className="bg-white/5 border border-white/10 text-white px-4 py-2.5 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition"
              >
                Générer Facture
              </button>
              <button
                onClick={() => setIsExpenseModalOpen(true)}
                className="bg-red-600 text-white px-5 py-2.5 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-red-700 transition flex items-center gap-2 shadow-lg shadow-red-600/20"
              >
                <PlusIcon /> Nouvelle Dépense
              </button>
            </div>
          </div>

          {/* KPIs Financiers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                Chiffre d'affaires (Total)
              </p>
              <p className="text-3xl font-bold text-green-400">
                {data.kpis.revenue} DH
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                Dépenses (Total)
              </p>
              <p className="text-3xl font-bold text-red-400">
                {data.kpis.expenses} DH
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                Bénéfice Net
              </p>
              <p className="text-3xl font-bold text-white">
                {data.kpis.profit} DH
              </p>
            </div>
          </div>

          {/* Onglets */}
          <div className="flex gap-2 mb-6 border-b border-white/10 pb-2 overflow-x-auto">
            {["Factures", "Paiements", "Dépenses"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition ${activeTab === tab ? "text-red-600 border-b-2 border-red-600" : "text-gray-500 hover:text-white"}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Contenu : Factures */}
          {activeTab === "Factures" && (
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-[#050505]/50 text-[10px] uppercase tracking-widest text-gray-400 border-b border-white/10">
                  <tr>
                    <th className="px-6 py-4 font-bold">N° Facture</th>
                    <th className="px-6 py-4 font-bold">Client</th>
                    <th className="px-6 py-4 font-bold">Date</th>
                    <th className="px-6 py-4 font-bold">Montant TTC</th>
                    <th className="px-6 py-4 font-bold">Statut</th>
                    <th className="px-6 py-4 font-bold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {data.invoices.map((inv: any) => (
                    <tr key={inv.id} className="hover:bg-white/5 transition">
                      <td className="px-6 py-4 font-mono text-xs">
                        {inv.invoice_number}
                      </td>
                      <td className="px-6 py-4 text-white font-medium">
                        {inv.reservation?.driver_first_name}{" "}
                        {inv.reservation?.driver_last_name}
                      </td>
                      <td className="px-6 py-4 text-gray-400">
                        {formatDate(inv.issue_date)}
                      </td>
                      <td className="px-6 py-4 font-bold">
                        {inv.amount_ttc} MAD
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${inv.status === "paid" ? "bg-green-500/10 text-green-400 border-green-500/20" : "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"}`}
                        >
                          {inv.status === "paid" ? "Payée" : "En attente"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right flex justify-end gap-2">
                        {inv.status !== "paid" && (
                          <button
                            onClick={() => {
                              setSelectedInvoice(inv);
                              setIsPaymentModalOpen(true);
                            }}
                            className="text-green-500 hover:text-white transition text-[10px] font-bold uppercase tracking-widest bg-green-500/10 px-3 py-1.5 rounded-lg"
                          >
                            Encaisser
                          </button>
                        )}
                        <button
                          onClick={() =>
                            handleDownloadPdf(inv.id, inv.invoice_number)
                          }
                          className="text-gray-400 hover:text-white transition p-2"
                          title="Télécharger le PDF"
                        >
                          <DownloadIcon />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {data.invoices.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="text-center py-6 text-gray-500"
                      >
                        Aucune facture générée.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Contenu : Paiements */}
          {activeTab === "Paiements" && (
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-[#050505]/50 text-[10px] uppercase tracking-widest text-gray-400 border-b border-white/10">
                  <tr>
                    <th className="px-6 py-4 font-bold">ID Paiement</th>
                    <th className="px-6 py-4 font-bold">Facture liée</th>
                    <th className="px-6 py-4 font-bold">Date</th>
                    <th className="px-6 py-4 font-bold">Méthode</th>
                    <th className="px-6 py-4 font-bold">Montant</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {data.payments.map((pay: any) => (
                    <tr key={pay.id} className="hover:bg-white/5 transition">
                      <td className="px-6 py-4 font-mono text-xs">
                        PAY-{pay.id.toString().padStart(3, "0")}
                      </td>
                      <td className="px-6 py-4 text-gray-400 font-mono text-xs">
                        {pay.invoice?.invoice_number}
                      </td>
                      <td className="px-6 py-4 text-gray-400">
                        {formatDate(pay.payment_date)}
                      </td>
                      <td className="px-6 py-4 text-gray-300 capitalize">
                        {pay.method}
                      </td>
                      <td className="px-6 py-4 font-bold text-white">
                        {pay.amount} MAD
                      </td>
                    </tr>
                  ))}
                  {data.payments.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="text-center py-6 text-gray-500"
                      >
                        Aucun paiement enregistré.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Contenu : Dépenses */}
          {activeTab === "Dépenses" && (
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-[#050505]/50 text-[10px] uppercase tracking-widest text-gray-400 border-b border-white/10">
                  <tr>
                    <th className="px-6 py-4 font-bold">Catégorie</th>
                    <th className="px-6 py-4 font-bold">Description</th>
                    <th className="px-6 py-4 font-bold">Date</th>
                    <th className="px-6 py-4 font-bold">Montant</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {data.expenses.map((exp: any) => (
                    <tr key={exp.id} className="hover:bg-white/5 transition">
                      <td className="px-6 py-4">
                        <span className="bg-white/10 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest text-gray-300">
                          {exp.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-white">
                        {exp.description}
                      </td>
                      <td className="px-6 py-4 text-gray-400">
                        {formatDate(exp.expense_date)}
                      </td>
                      <td className="px-6 py-4 font-bold text-red-400">
                        - {exp.amount} MAD
                      </td>
                    </tr>
                  ))}
                  {data.expenses.length === 0 && (
                    <tr>
                      <td
                        colSpan={4}
                        className="text-center py-6 text-gray-500"
                      >
                        Aucune dépense enregistrée.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* MODAL : GÉNÉRER FACTURE */}
      {isInvoiceModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0a0a0c] border border-white/10 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="flex justify-between items-center p-6 border-b border-white/10">
              <h2 className="text-xl font-bold">Générer une Facture</h2>
              <button
                onClick={() => setIsInvoiceModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <CloseIcon />
              </button>
            </div>
            <form
              className="p-6 space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const token = localStorage.getItem("auth_token");
                const res = await fetch("/api/admin/finance/invoices", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                  },
                  body: JSON.stringify({
                    reservation_id: formData.get("reservation_id"),
                  }),
                });
                if (res.ok) {
                  setIsInvoiceModalOpen(false);
                  fetchFinanceData();
                } else {
                  alert("Erreur (La facture existe peut-être déjà ?)");
                }
              }}
            >
              <div>
                <label className="block text-xs text-gray-400 mb-1">
                  Sélectionner une réservation terminée
                </label>
                <select
                  required
                  name="reservation_id"
                  className="w-full bg-black/50 border border-white/10 p-3 rounded-lg text-white"
                >
                  <option value="">Choisir une réservation...</option>

                  {/* 👇 On boucle sur les réservations éligibles au lieu de les mettre en dur 👇 */}
                  {data.eligibleReservations.map((res: any) => (
                    <option key={res.id} value={res.id}>
                      RES-{res.id.toString().padStart(4, "0")} •{" "}
                      {res.driver_first_name} {res.driver_last_name} •{" "}
                      {res.vehicle?.brand} {res.vehicle?.model} • Total:{" "}
                      {Number(res.total_price) + Number(res.additional_fees)}{" "}
                      MAD
                    </option>
                  ))}
                </select>
                {data.eligibleReservations.length === 0 && (
                  <p className="text-[10px] text-yellow-500 mt-2">
                    Aucune réservation terminée en attente de facturation.
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="w-full bg-red-600 text-white font-bold py-3 rounded-xl mt-4 hover:bg-red-700 transition"
              >
                Générer
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL : ENREGISTRER PAIEMENT */}
      {isPaymentModalOpen && selectedInvoice && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0a0a0c] border border-white/10 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="flex justify-between items-center p-6 border-b border-white/10">
              <h2 className="text-xl font-bold">Encaisser la Facture</h2>
              <button
                onClick={() => setIsPaymentModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <CloseIcon />
              </button>
            </div>
            <form
              className="p-6 space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const token = localStorage.getItem("auth_token");
                const res = await fetch("/api/admin/finance/payments", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                  },
                  body: JSON.stringify({
                    invoice_id: selectedInvoice.id,
                    amount: formData.get("amount"),
                    method: formData.get("method"),
                  }),
                });
                if (res.ok) {
                  setIsPaymentModalOpen(false);
                  fetchFinanceData();
                } else {
                  alert("Erreur");
                }
              }}
            >
              <div className="bg-white/5 p-4 rounded-xl border border-white/10 mb-4">
                <p className="text-sm text-gray-300">
                  Facture :{" "}
                  <strong className="text-white">
                    {selectedInvoice.invoice_number}
                  </strong>
                </p>
                <p className="text-sm text-gray-300">
                  Montant attendu :{" "}
                  <strong className="text-red-500">
                    {selectedInvoice.amount_ttc} MAD
                  </strong>
                </p>
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">
                  Montant encaissé (MAD)
                </label>
                <input
                  required
                  name="amount"
                  type="number"
                  defaultValue={selectedInvoice.amount_ttc}
                  className="w-full bg-black/50 border border-white/10 p-3 rounded-lg text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">
                  Méthode de paiement
                </label>
                <select
                  name="method"
                  className="w-full bg-black/50 border border-white/10 p-3 rounded-lg text-white"
                >
                  <option value="Espèces">Espèces</option>
                  <option value="Carte Bancaire">Carte Bancaire</option>
                  <option value="Virement">Virement</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full bg-green-600 text-white font-bold py-3 rounded-xl mt-4 hover:bg-green-700 transition"
              >
                Confirmer le paiement
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL : AJOUTER DÉPENSE */}
      {isExpenseModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0a0a0c] border border-white/10 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="flex justify-between items-center p-6 border-b border-white/10">
              <h2 className="text-xl font-bold">Nouvelle Dépense</h2>
              <button
                onClick={() => setIsExpenseModalOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <CloseIcon />
              </button>
            </div>
            <form
              className="p-6 space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const token = localStorage.getItem("auth_token");
                const res = await fetch("/api/admin/finance/expenses", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                  },
                  body: JSON.stringify({
                    category: formData.get("category"),
                    description: formData.get("description"),
                    amount: formData.get("amount"),
                  }),
                });
                if (res.ok) {
                  setIsExpenseModalOpen(false);
                  fetchFinanceData();
                } else {
                  alert("Erreur");
                }
              }}
            >
              <div>
                <label className="block text-xs text-gray-400 mb-1">
                  Catégorie
                </label>
                <select
                  name="category"
                  className="w-full bg-black/50 border border-white/10 p-3 rounded-lg text-white"
                >
                  <option value="Carburant">Carburant</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Salaires">Salaires</option>
                  <option value="Lavage">Lavage</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">
                  Description
                </label>
                <input
                  required
                  name="description"
                  type="text"
                  placeholder="Ex: Plein d'essence Clio"
                  className="w-full bg-black/50 border border-white/10 p-3 rounded-lg text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">
                  Montant (MAD)
                </label>
                <input
                  required
                  name="amount"
                  type="number"
                  className="w-full bg-black/50 border border-white/10 p-3 rounded-lg text-white"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-red-600 text-white font-bold py-3 rounded-xl mt-4 hover:bg-red-700 transition"
              >
                Enregistrer la dépense
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
