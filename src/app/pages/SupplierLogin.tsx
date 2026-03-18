import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { Header } from "../components/Header";
import { Mail, Lock, AlertCircle, LogIn } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export function SupplierLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await signIn(email, password);

      if (result.success) {
        // Redirect to supplier dashboard
        const from = (location.state as any)?.from || "/leverandør-dashboard";
        navigate(from, { replace: true });
      } else {
        setError(result.error || "Innlogging feilet. Sjekk e-post og passord.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Innlogging feilet. Prøv igjen.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#17384E] via-[#1a4459] to-[#17384E]">
      <Header variant="simple" title="Leverandør-innlogging" onBack={() => navigate("/")} />

      <div className="max-w-md mx-auto px-4 sm:px-6 py-6 sm:py-12">
        <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
          {/* Logo */}
          <div className="text-center mb-6 sm:mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-[#E07B3E] to-[#17384E] rounded-full mb-3 sm:mb-4">
              <span className="text-2xl sm:text-3xl">🔧</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#111827] mb-2">
              Leverandør-portal
            </h1>
            <p className="text-sm sm:text-base text-[#6B7280]">Logg inn som leverandør</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-red-800">{error}</p>
              </div>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#111827] mb-2">
                E-post
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="din@bedrift.no"
                  required
                  className="w-full h-12 sm:h-14 pl-11 pr-4 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E07B3E] focus:border-transparent text-base"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#111827] mb-2">
                Passord
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280]" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full h-12 sm:h-14 pl-11 pr-4 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E07B3E] focus:border-transparent text-base"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <label className="flex items-center gap-2 cursor-pointer touch-manipulation">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-[#E5E7EB] text-[#E07B3E] focus:ring-[#E07B3E]"
                />
                <span className="text-sm text-[#6B7280]">Husk meg</span>
              </label>
              <button
                type="button"
                className="text-sm text-[#E07B3E] hover:underline text-left sm:text-right touch-manipulation"
              >
                Glemt passord?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 sm:h-14 bg-[#E07B3E] text-white rounded-lg font-semibold hover:bg-[#c96a32] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 touch-manipulation"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Logger inn...
                </>
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  Logg inn
                </>
              )}
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-8 pt-6 border-t border-[#E5E7EB] text-center">
            <p className="text-[#6B7280]">
              Har du ikke leverandør-konto?{" "}
              <button
                onClick={() => navigate("/registrer?role=supplier")}
                className="text-[#E07B3E] font-semibold hover:underline"
              >
                Registrer deg her
              </button>
            </p>
          </div>

          {/* Customer Login Link */}
          <div className="mt-4 text-center">
            <button
              onClick={() => navigate("/logg-inn")}
              className="text-sm text-[#6B7280] hover:text-[#111827]"
            >
              Er du kunde? →
            </button>
          </div>
        </div>

        {/* Demo Credentials */}
        <div className="mt-6 bg-orange-50 border border-orange-200 rounded-lg p-4">
          <h3 className="font-semibold text-orange-900 text-sm mb-2">
            🔧 Leverandør demo-pålogging
          </h3>
          <p className="text-xs text-orange-800 mb-2">
            Bruk testleverandør-kontoen:
          </p>
          <div className="text-xs text-orange-800 space-y-1 mb-3">
            <p>
              <strong>E-post:</strong> leverandor@test.no
            </p>
            <p>
              <strong>Passord:</strong> passord123
            </p>
          </div>
          <button
            onClick={() => navigate("/admin")}
            className="w-full h-10 bg-orange-600 text-white rounded-lg text-xs font-semibold hover:bg-orange-700 transition-colors"
          >
            Opprett testleverandør i Admin Panel →
          </button>
        </div>
      </div>
    </div>
  );
}
