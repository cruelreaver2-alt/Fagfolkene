import { useState } from "react";
import { Header } from "../components/Header";
import { useNavigate } from "react-router";
import { projectId, publicAnonKey } from "/utils/supabase/info";
import { 
  CheckCircle, 
  Mail, 
  MessageSquare, 
  Database, 
  Bell, 
  Users, 
  FileText,
  Settings,
  TrendingUp,
  Shield
} from "lucide-react";

export function AdminPanel() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50">
      <Header variant="simple" title="Admin Dashboard" onBack={() => navigate("/")} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Velkommen til Admin Dashboard
          </h1>
          <p className="text-gray-600">
            Administrer plattformen, brukere og innhold fra ett sentralt sted
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Totalt antall brukere</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">248</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-green-600 font-medium">+12%</span>
              <span className="text-gray-500 ml-1">denne måneden</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Aktive leverandører</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">47</p>
              </div>
              <div className="p-3 bg-emerald-50 rounded-lg">
                <Shield className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-gray-500">50 testpiloter tilgjengelig</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Ventende godkjenninger</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">3</p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <CheckCircle className="w-6 h-6 text-orange-600" />
              </div>
            </div>
            <div className="mt-4">
              <button
                onClick={() => navigate("/admin/leverandør-godkjenninger")}
                className="text-sm text-orange-600 hover:text-orange-700 font-medium"
              >
                Se godkjenninger →
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Produkter i database</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">705</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <Database className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-gray-500">Alle kategorier</span>
            </div>
          </div>
        </div>

        {/* Main Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Supplier Management */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Leverandørstyring
              </h3>
            </div>
            <div className="p-6 space-y-3">
              <button
                onClick={() => navigate("/admin/leverandør-godkjenninger")}
                className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200 flex items-center justify-between group"
              >
                <span className="font-medium text-gray-900">Godkjenn leverandører</span>
                <span className="text-gray-400 group-hover:text-gray-600">→</span>
              </button>
              <button
                onClick={() => navigate("/admin/invitasjoner")}
                className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200 flex items-center justify-between group"
              >
                <span className="font-medium text-gray-900">Send invitasjoner</span>
                <span className="text-gray-400 group-hover:text-gray-600">→</span>
              </button>
            </div>
          </div>

          {/* Communication */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 px-6 py-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Kommunikasjon
              </h3>
            </div>
            <div className="p-6 space-y-3">
              <button
                onClick={() => navigate("/admin/e-post-editor")}
                className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200 flex items-center justify-between group"
              >
                <span className="font-medium text-gray-900">E-post maler</span>
                <span className="text-gray-400 group-hover:text-gray-600">→</span>
              </button>
              <button
                onClick={() => navigate("/admin-chat-panel")}
                className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200 flex items-center justify-between group"
              >
                <span className="font-medium text-gray-900">Kundeservice chat</span>
                <span className="text-gray-400 group-hover:text-gray-600">→</span>
              </button>
              <button
                onClick={() => navigate("/email-preview")}
                className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200 flex items-center justify-between group"
              >
                <span className="font-medium text-gray-900">Forhåndsvis e-poster</span>
                <span className="text-gray-400 group-hover:text-gray-600">→</span>
              </button>
            </div>
          </div>

          {/* System Settings */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Settings className="w-5 h-5" />
                System & Innhold
              </h3>
            </div>
            <div className="p-6 space-y-3">
              <button
                onClick={() => navigate("/facebook-annonsorer")}
                className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200 flex items-center justify-between group"
              >
                <span className="font-medium text-gray-900">Facebook markedsføring</span>
                <span className="text-gray-400 group-hover:text-gray-600">→</span>
              </button>
              <button
                onClick={() => navigate("/varslinger")}
                className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200 flex items-center justify-between group"
              >
                <span className="font-medium text-gray-900">Test notifikasjoner</span>
                <span className="text-gray-400 group-hover:text-gray-600">→</span>
              </button>
              <button
                onClick={() => navigate("/facebook-ressurser")}
                className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200 flex items-center justify-between group"
              >
                <span className="font-medium text-gray-900">Marketing assets</span>
                <span className="text-gray-400 group-hover:text-gray-600">→</span>
              </button>
              <button
                onClick={() => navigate("/logo-nedlasting")}
                className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200 flex items-center justify-between group"
              >
                <span className="font-medium text-gray-900">Logo & branding</span>
                <span className="text-gray-400 group-hover:text-gray-600">→</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quick Access Tools */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-gray-600" />
            Hurtigtilgang
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <button
              onClick={() => navigate("/logg-inn")}
              className="px-4 py-3 text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200"
            >
              Kunde-innlogging
            </button>
            <button
              onClick={() => navigate("/leverandør-logg-inn")}
              className="px-4 py-3 text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200"
            >
              Leverandør-innlogging
            </button>
            <button
              onClick={() => navigate("/privacy-policy")}
              className="px-4 py-3 text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200"
            >
              Personvernerklæring
            </button>
            <button
              onClick={() => navigate("/vilkår-for-bruk")}
              className="px-4 py-3 text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200"
            >
              Vilkår & betingelser
            </button>
          </div>
        </div>

        {/* System Status */}
        <div className="mt-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold mb-1">Systemstatus</h3>
              <p className="text-blue-100 text-sm">Alle systemer kjører optimalt</p>
            </div>
            <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="font-medium text-sm">Online</span>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-2">
                <Database className="w-4 h-4" />
                <span className="text-sm font-medium">Database</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-xs text-blue-100">Operativ</span>
              </div>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-2">
                <Mail className="w-4 h-4" />
                <span className="text-sm font-medium">E-post tjeneste</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-xs text-blue-100">Operativ</span>
              </div>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-4 h-4" />
                <span className="text-sm font-medium">Autentisering</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-xs text-blue-100">Operativ</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}