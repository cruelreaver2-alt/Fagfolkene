import { useState, useEffect } from "react";
import { Header } from "../components/Header";
import { useNavigate } from "react-router";
import { projectId, publicAnonKey } from "/utils/supabase/info";
import { CheckCircle, XCircle, Mail, Phone, Building, Calendar, FileText, Clock, Search, Filter, Trash2 } from "lucide-react";

interface SupplierRegistration {
  id: string;
  email: string;
  name: string;
  company: string;
  phone: string;
  orgNumber: string;
  category: string;
  certifications: string[];
  status: "pending" | "approved" | "rejected";
  submittedAt: string;
  password?: string;
  userId?: string;
}

export function AdminSupplierApprovals() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [registrations, setRegistrations] = useState<SupplierRegistration[]>([]);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [selectedRegistration, setSelectedRegistration] = useState<SupplierRegistration | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState<"all" | "pending" | "approved" | "rejected">("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch all pending registrations
  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-8d200dba/admin/supplier-registrations`,
        {
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Kunne ikke hente registreringer");
      }

      const data = await response.json();
      setRegistrations(data.registrations || []);
    } catch (error) {
      console.error("Error fetching registrations:", error);
      setMessage({
        type: "error",
        text: error instanceof Error ? error.message : "Kunne ikke hente registreringer",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (registration: SupplierRegistration) => {
    if (!confirm(`Er du sikker på at du vil godkjenne ${registration.name} (${registration.email})?`)) {
      return;
    }

    setActionLoading(true);
    setMessage(null);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-8d200dba/admin/approve-supplier`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({
            email: registration.email,
          }),
        }
      );

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Kunne ikke godkjenne leverandør");
      }

      setMessage({
        type: "success",
        text: `✅ ${registration.name} er godkjent! Godkjennings-e-post er sendt til ${registration.email}`,
      });

      // Refresh registrations
      await fetchRegistrations();
      setSelectedRegistration(null);
    } catch (error) {
      console.error("Error approving supplier:", error);
      setMessage({
        type: "error",
        text: error instanceof Error ? error.message : "Kunne ikke godkjenne leverandør",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async (registration: SupplierRegistration) => {
    const reason = prompt(
      `Begrunn hvorfor ${registration.name} avslås (dette sendes til leverandøren):`
    );

    if (!reason) {
      return; // User cancelled
    }

    setActionLoading(true);
    setMessage(null);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-8d200dba/admin/reject-supplier`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({
            email: registration.email,
            reason,
          }),
        }
      );

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Kunne ikke avslå leverandør");
      }

      setMessage({
        type: "success",
        text: `${registration.name} er avslått. Avslagsmelding er sendt til ${registration.email}`,
      });

      // Refresh registrations
      await fetchRegistrations();
      setSelectedRegistration(null);
    } catch (error) {
      console.error("Error rejecting supplier:", error);
      setMessage({
        type: "error",
        text: error instanceof Error ? error.message : "Kunne ikke avslå leverandør",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleRemove = async (registration: SupplierRegistration) => {
    const reason = prompt(
      `Begrunn hvorfor ${registration.name} skal fjernes (dette sendes til leverandøren):`
    );

    if (reason === null) {
      return; // User cancelled
    }

    if (!confirm(`Er du sikker på at du vil fjerne ${registration.name} (${registration.email})? Dette vil slette bruker, profil og all tilhørende data.`)) {
      return;
    }

    setActionLoading(true);
    setMessage(null);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-8d200dba/admin/remove-supplier`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({
            email: registration.email,
            reason: reason || undefined,
          }),
        }
      );

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Kunne ikke fjerne leverandør");
      }

      setMessage({
        type: "success",
        text: `✅ ${registration.name} er fjernet! Varsel er sendt til ${registration.email}`,
      });

      // Refresh registrations
      await fetchRegistrations();
      setSelectedRegistration(null);
    } catch (error) {
      console.error("Error removing supplier:", error);
      setMessage({
        type: "error",
        text: error instanceof Error ? error.message : "Kunne ikke fjerne leverandør",
      });
    } finally {
      setActionLoading(false);
    }
  };

  // Filter registrations
  const filteredRegistrations = registrations.filter((reg) => {
    const matchesStatus = filterStatus === "all" || reg.status === filterStatus;
    const matchesSearch = 
      reg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reg.company.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const pendingCount = registrations.filter((r) => r.status === "pending").length;
  const approvedCount = registrations.filter((r) => r.status === "approved").length;
  const rejectedCount = registrations.filter((r) => r.status === "rejected").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50">
      <Header variant="simple" title="Leverandør-godkjenninger" onBack={() => navigate("/admin")} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Leverandør-godkjenninger</h1>
          <p className="text-gray-600">
            Behandle og godkjenn leverandører som ønsker å bli testpiloter
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Venter på godkjenning</p>
                <p className="text-3xl font-bold text-orange-600 mt-2">{pendingCount}</p>
              </div>
              <div className="p-3 bg-orange-50 rounded-xl">
                <Clock className="w-8 h-8 text-orange-600" />
              </div>
            </div>
            {pendingCount > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500">Krever handling</p>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Godkjent</p>
                <p className="text-3xl font-bold text-green-600 mt-2">{approvedCount}</p>
              </div>
              <div className="p-3 bg-green-50 rounded-xl">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500">Aktive testpiloter</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avslått</p>
                <p className="text-3xl font-bold text-red-600 mt-2">{rejectedCount}</p>
              </div>
              <div className="p-3 bg-red-50 rounded-xl">
                <XCircle className="w-8 h-8 text-red-600" />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500">Ikke kvalifisert</p>
            </div>
          </div>
        </div>

        {/* Message */}
        {message && (
          <div
            className={`mb-6 p-4 rounded-xl border-2 ${
              message.type === "success"
                ? "bg-green-50 text-green-800 border-green-200"
                : "bg-red-50 text-red-800 border-red-200"
            }`}
          >
            <p className="font-medium">{message.text}</p>
          </div>
        )}

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Søk etter navn, e-post eller bedrift..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setFilterStatus("all")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filterStatus === "all"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Alle ({registrations.length})
              </button>
              <button
                onClick={() => setFilterStatus("pending")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filterStatus === "pending"
                    ? "bg-orange-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Pending ({pendingCount})
              </button>
              <button
                onClick={() => setFilterStatus("approved")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filterStatus === "approved"
                    ? "bg-green-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Godkjent ({approvedCount})
              </button>
              <button
                onClick={() => setFilterStatus("rejected")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filterStatus === "rejected"
                    ? "bg-red-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Avslått ({rejectedCount})
              </button>
            </div>
          </div>
        </div>

        {/* Registrations List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {loading ? (
            <div className="p-12 text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
              <p className="mt-4 text-gray-600 font-medium">Henter registreringer...</p>
            </div>
          ) : filteredRegistrations.length === 0 ? (
            <div className="p-12 text-center">
              <div className="text-6xl mb-4">📋</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {searchTerm || filterStatus !== "all" 
                  ? "Ingen resultater funnet" 
                  : "Ingen registreringer ennå"}
              </h3>
              <p className="text-gray-600">
                {searchTerm || filterStatus !== "all"
                  ? "Prøv å endre søket eller filteret"
                  : "Nye leverandør-registreringer vil vises her"}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredRegistrations.map((registration) => (
                <div
                  key={registration.id}
                  className={`p-6 hover:bg-gray-50 transition-colors ${
                    selectedRegistration?.id === registration.id ? "bg-blue-50 border-l-4 border-blue-500" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-lg font-bold text-gray-900 truncate">
                          {registration.name}
                        </h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
                            registration.status === "pending"
                              ? "bg-orange-100 text-orange-800"
                              : registration.status === "approved"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {registration.status === "pending" && <Clock className="w-3 h-3" />}
                          {registration.status === "approved" && <CheckCircle className="w-3 h-3" />}
                          {registration.status === "rejected" && <XCircle className="w-3 h-3" />}
                          {registration.status === "pending"
                            ? "Venter"
                            : registration.status === "approved"
                            ? "Godkjent"
                            : "Avslått"}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Building className="w-4 h-4 text-gray-400" />
                          <span className="truncate">{registration.company}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Mail className="w-4 h-4 text-gray-400" />
                          <span className="truncate">{registration.email}</span>
                        </div>
                        {registration.phone && (
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Phone className="w-4 h-4 text-gray-400" />
                            <span>{registration.phone}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span>
                            {new Date(registration.submittedAt).toLocaleDateString("no-NO", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                      </div>

                      {registration.category && (
                        <div className="mb-3">
                          <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-medium">
                            {registration.category}
                          </span>
                        </div>
                      )}

                      {/* Expanded details */}
                      {selectedRegistration?.id === registration.id && (
                        <div className="mt-4 pt-4 border-t border-gray-200 bg-white rounded-lg p-4">
                          <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                            <FileText className="w-4 h-4" />
                            Fullstendige detaljer
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            {registration.orgNumber && (
                              <div>
                                <span className="text-gray-600">Org.nr:</span>
                                <span className="ml-2 font-medium text-gray-900">
                                  {registration.orgNumber}
                                </span>
                              </div>
                            )}
                            {registration.certifications && registration.certifications.length > 0 && (
                              <div className="md:col-span-2">
                                <span className="text-gray-600 block mb-2">Sertifiseringer:</span>
                                <div className="flex flex-wrap gap-2">
                                  {registration.certifications.map((cert, idx) => (
                                    <span
                                      key={idx}
                                      className="px-3 py-1 bg-green-50 text-green-700 rounded-lg text-xs font-medium flex items-center gap-1"
                                    >
                                      <FileText className="w-3 h-3" />
                                      {cert}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => setSelectedRegistration(
                          selectedRegistration?.id === registration.id ? null : registration
                        )}
                        className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                      >
                        {selectedRegistration?.id === registration.id ? "Skjul" : "Vis detaljer"}
                      </button>
                      
                      {registration.status === "pending" && (
                        <>
                          <button
                            onClick={() => handleApprove(registration)}
                            disabled={actionLoading}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 whitespace-nowrap"
                          >
                            <CheckCircle className="w-4 h-4" />
                            Godkjenn
                          </button>
                          <button
                            onClick={() => handleReject(registration)}
                            disabled={actionLoading}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 whitespace-nowrap"
                          >
                            <XCircle className="w-4 h-4" />
                            Avslå
                          </button>
                        </>
                      )}
                      
                      <button
                        onClick={() => handleRemove(registration)}
                        disabled={actionLoading}
                        className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-semibold hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 whitespace-nowrap"
                      >
                        <Trash2 className="w-4 h-4" />
                        Fjern
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info box */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Slik fungerer godkjenningsprosessen
          </h3>
          <ol className="text-sm text-blue-800 space-y-2 list-decimal list-inside">
            <li>Leverandører sender inn registreringsforespørsel via /registrer-leverandor</li>
            <li>Du mottar varsling på e-post til kundeservice@handtverkeren.no</li>
            <li>Klikk "Vis detaljer" for å se fullstendige opplysninger</li>
            <li><strong>Godkjenn:</strong> Oppretter bruker automatisk og sender velkomst-e-post med innloggingsinfo</li>
            <li><strong>Avslå:</strong> Sender avslagsmelding med din begrunnelse til leverandøren</li>
            <li><strong>Fjern:</strong> Sletter bruker, profil og all data permanent. Sender varsel til leverandøren</li>
            <li>Leverandører kan logge inn på /leverandor-logg-inn etter godkjenning</li>
          </ol>
        </div>
      </div>
    </div>
  );
}