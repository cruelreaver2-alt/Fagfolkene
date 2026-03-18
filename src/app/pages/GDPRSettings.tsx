import React, { useState, useEffect } from "react";
import { Shield, Download, Trash2, Eye, AlertTriangle, CheckCircle, Loader2 } from "lucide-react";
import { projectId, publicAnonKey } from "/utils/supabase/info";

interface DataSummary {
  profileExists: boolean;
  accountCreated: string;
  dataTypes: {
    jobs: number;
    offers: number;
    reviews: number;
    messages: number;
    notifications: number;
  };
  personalInfo: {
    name: string;
    email: string;
    role: string;
  };
}

export default function GDPRSettings() {
  const [user, setUser] = useState<any>(null);
  const [dataSummary, setDataSummary] = useState<DataSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const sessionStr = localStorage.getItem("session");
      if (!sessionStr) {
        window.location.href = "/login";
        return;
      }

      const session = JSON.parse(sessionStr);
      setUser(session.user);

      // Fetch data summary
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-8d200dba/gdpr/summary/${session.user.id}`,
        {
          headers: {
            "Authorization": `Bearer ${session.access_token}`,
          },
        }
      );

      const data = await response.json();
      if (data.success) {
        setDataSummary(data.summary);
      }
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      setExporting(true);
      const sessionStr = localStorage.getItem("session");
      if (!sessionStr) return;

      const session = JSON.parse(sessionStr);

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-8d200dba/gdpr/export/${session.user.id}`,
        {
          headers: {
            "Authorization": `Bearer ${session.access_token}`,
          },
        }
      );

      const result = await response.json();
      if (result.success) {
        // Download as JSON file
        const blob = new Blob([JSON.stringify(result.data, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `handtverkeren-data-export-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        alert("✅ Dataene dine er lastet ned!");
      } else {
        alert("❌ Kunne ikke eksportere data: " + result.error);
      }
    } catch (error) {
      console.error("Export error:", error);
      alert("❌ En feil oppstod under eksport");
    } finally {
      setExporting(false);
    }
  };

  const handleDelete = async () => {
    if (deleteConfirmText !== "SLETT PERMANENT") {
      alert("Vennligst skriv 'SLETT PERMANENT' for å bekrefte");
      return;
    }

    try {
      setDeleting(true);
      const sessionStr = localStorage.getItem("session");
      if (!sessionStr) return;

      const session = JSON.parse(sessionStr);

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-8d200dba/gdpr/delete/${session.user.id}`,
        {
          method: "DELETE",
          headers: {
            "Authorization": `Bearer ${session.access_token}`,
          },
        }
      );

      const result = await response.json();
      if (result.success) {
        alert("✅ Kontoen din er slettet permanent");
        localStorage.removeItem("session");
        window.location.href = "/";
      } else {
        alert("❌ Kunne ikke slette konto: " + result.error);
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("❌ En feil oppstod under sletting");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#17384E] animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#17384E] to-[#E07B3E] rounded-2xl p-8 mb-8 text-white">
          <div className="flex items-center gap-4 mb-4">
            <Shield className="w-12 h-12" />
            <div>
              <h1 className="text-3xl font-bold">Personvern & Data</h1>
              <p className="text-gray-200 mt-1">Håndter dine personopplysninger (GDPR)</p>
            </div>
          </div>
        </div>

        {/* Data Summary */}
        {dataSummary && (
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
            <h2 className="text-2xl font-bold text-[#17384E] mb-6">Dine personopplysninger</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Navn</p>
                <p className="font-semibold text-gray-900">{dataSummary.personalInfo.name}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">E-post</p>
                <p className="font-semibold text-gray-900">{dataSummary.personalInfo.email}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Rolle</p>
                <p className="font-semibold text-gray-900">
                  {dataSummary.personalInfo.role === "supplier" ? "Leverandør" : 
                   dataSummary.personalInfo.role === "customer" ? "Kunde" : "Admin"}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Konto opprettet</p>
                <p className="font-semibold text-gray-900">
                  {new Date(dataSummary.accountCreated).toLocaleDateString("nb-NO")}
                </p>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="font-semibold text-gray-900 mb-4">Lagret data:</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600">{dataSummary.dataTypes.jobs}</p>
                  <p className="text-xs text-gray-600 mt-1">Jobber</p>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600">{dataSummary.dataTypes.offers}</p>
                  <p className="text-xs text-gray-600 mt-1">Tilbud</p>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600">{dataSummary.dataTypes.reviews}</p>
                  <p className="text-xs text-gray-600 mt-1">Anmeldelser</p>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600">{dataSummary.dataTypes.messages}</p>
                  <p className="text-xs text-gray-600 mt-1">Meldinger</p>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600">{dataSummary.dataTypes.notifications}</p>
                  <p className="text-xs text-gray-600 mt-1">Varsler</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* GDPR Actions */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <h2 className="text-2xl font-bold text-[#17384E] mb-6">Dine rettigheter under GDPR</h2>
          
          <div className="space-y-4">
            {/* View Privacy Policy */}
            <div className="flex items-start gap-4 p-4 border-2 border-gray-200 rounded-lg hover:border-[#E07B3E] transition-colors">
              <Eye className="w-6 h-6 text-[#E07B3E] flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">Personvernerklæring</h3>
                <p className="text-sm text-gray-700 mb-3">
                  Les vår fullstendige personvernerklæring for å forstå hvordan vi behandler dine data.
                </p>
                <a
                  href="/privacy-policy"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#E07B3E] hover:underline"
                >
                  Les personvernerklæring →
                </a>
              </div>
            </div>

            {/* Export Data */}
            <div className="flex items-start gap-4 p-4 border-2 border-gray-200 rounded-lg hover:border-[#E07B3E] transition-colors">
              <Download className="w-6 h-6 text-[#E07B3E] flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">Eksporter alle dine data</h3>
                <p className="text-sm text-gray-700 mb-3">
                  Last ned en kopi av alle personopplysninger vi har om deg i JSON-format.
                </p>
                <button
                  onClick={handleExport}
                  disabled={exporting}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#E07B3E] text-white rounded-lg font-semibold hover:bg-[#d16f35] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {exporting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Eksporterer...
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      Eksporter data
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Delete Account */}
            <div className="flex items-start gap-4 p-4 border-2 border-red-200 rounded-lg bg-red-50">
              <Trash2 className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-semibold text-red-900 mb-1">Slett konto permanent</h3>
                <p className="text-sm text-red-800 mb-3">
                  Dette vil slette alle dine personopplysninger permanent. Denne handlingen kan IKKE angres.
                </p>
                {!showDeleteConfirm ? (
                  <button
                    onClick={() => setShowDeleteConfirm(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    Slett konto
                  </button>
                ) : (
                  <div className="bg-white rounded-lg p-4 border-2 border-red-300">
                    <div className="flex items-start gap-3 mb-4">
                      <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-red-900 mb-1">Er du helt sikker?</p>
                        <p className="text-sm text-red-800 mb-3">
                          Dette vil permanent slette:
                        </p>
                        <ul className="text-sm text-red-800 list-disc list-inside space-y-1 mb-4">
                          <li>Din profil og kontodata</li>
                          <li>Alle meldinger</li>
                          <li>Alle varsler</li>
                          <li>Autentisering og innloggingstilgang</li>
                        </ul>
                        <p className="text-sm text-red-800 mb-3">
                          <strong>Merk:</strong> Jobber, tilbud og anmeldelser blir anonymisert (ikke slettet) for å bevare plattformens integritet.
                        </p>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Skriv "SLETT PERMANENT" for å bekrefte:
                      </label>
                      <input
                        type="text"
                        value={deleteConfirmText}
                        onChange={(e) => setDeleteConfirmText(e.target.value)}
                        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-red-500"
                        placeholder="SLETT PERMANENT"
                      />
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={handleDelete}
                        disabled={deleting || deleteConfirmText !== "SLETT PERMANENT"}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {deleting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Sletter...
                          </>
                        ) : (
                          <>
                            <Trash2 className="w-4 h-4" />
                            Ja, slett permanent
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => {
                          setShowDeleteConfirm(false);
                          setDeleteConfirmText("");
                        }}
                        disabled={deleting}
                        className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300 transition-colors disabled:opacity-50"
                      >
                        Avbryt
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
          <div className="flex items-start gap-3">
            <Shield className="w-6 h-6 text-blue-600 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">Har du spørsmål om personvern?</h3>
              <p className="text-sm text-blue-800 mb-3">
                Vi tar ditt personvern på alvor. Dersom du har spørsmål om hvordan vi behandler dine data, eller ønsker å utøve dine rettigheter under GDPR, kontakt oss:
              </p>
              <a
                href="mailto:kundeservice@handtverkeren.no"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-900 hover:underline"
              >
                kundeservice@handtverkeren.no →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
