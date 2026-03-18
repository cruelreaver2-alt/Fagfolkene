import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Copy, CheckCircle, Target, Users, Home, TrendingUp, Sparkles, Download } from "lucide-react";
import { copyToClipboard as safeCopyToClipboard } from "../utils/clipboard";
import { Header } from "../components/Header";

interface AdTemplate {
  id: string;
  target: "leverandører" | "kunder";
  headline: string;
  primaryText: string;
  callToAction: string;
  imageDescription: string;
  budget: string;
  duration: string;
}

export function FacebookAds() {
  const navigate = useNavigate();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedTarget, setSelectedTarget] = useState<"all" | "leverandører" | "kunder">("all");

  const copyToClipboard = async (text: string, id: string) => {
    const success = await safeCopyToClipboard(text);
    if (success) {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const adTemplates: AdTemplate[] = [
    // LEVERANDØR-ANNONSER
    {
      id: "leverandor-1",
      target: "leverandører",
      headline: "Bli en av de 50 testpilotene! 🚀",
      primaryText: `Er du håndverker og vil være med på å forme fremtidens plattform?

Vi søker 50 erfarne fagfolk til vårt eksklusive testpilot-program!

✅ Gratis tilgang i testperioden
✅ Ubegrenset antall kundeforespørsler
✅ Profesjonell tilbudskalkulator med materialdatabase
✅ Få tilgang til nye kunder før alle andre
✅ Påvirk utviklingen av plattformen

Søk nå - kun 50 plasser tilgjengelig! 👉`,
      callToAction: "Søk nå",
      imageDescription: "Bilde: Profesjonell håndverker med verktøy, moderne design med Håndtverkeren-logo og teksten '50 testpiloter søkes'",
      budget: "500-1000 kr/dag",
      duration: "7-14 dager"
    },
    {
      id: "leverandor-2",
      target: "leverandører",
      headline: "Sliter du med å finne nye kunder?",
      primaryText: `Vi fikser det! 🔧

Håndtverkeren kobler deg med kunder som aktivt søker dine tjenester.

🎯 Kun relevante forespørsler
⏱️ Spar tid på markedsføring
💰 Fokuser på det du kan best

BLI TESTPILOT - NÅ GRATIS! 
Kun 50 plasser igjen.

Swipe opp for å søke! 👆`,
      callToAction: "Søk nå",
      imageDescription: "Vertikal story-format (1080x1920): Før/etter - tom kalender vs full kalender med jobber",
      budget: "300-600 kr/dag",
      duration: "7 dager"
    },
    {
      id: "leverandor-3",
      target: "leverandører",
      headline: "Derfor velger håndverkere Håndtverkeren",
      primaryText: `Se hvordan andre fagfolk bruker Håndtverkeren til å vokse sin virksomhet! 

Swipe for å se fordelene 👉

Klar for å bli testpilot? Kun 50 plasser!`,
      callToAction: "Bli testpilot",
      imageDescription: `Carousel med 4 kort:
1. "Profesjonell kalkulator" - Bilde av tilbudskalkulator
2. "Materialdatabase med 705+ produkter" - Bilde av database
3. "Direkte kommunikasjon" - Chat-interface
4. "Bli testpilot nå!" - CTA med søknadsknapp`,
      budget: "400-800 kr/dag",
      duration: "10-14 dager"
    },

    // KUNDE-ANNONSER
    {
      id: "kunde-1",
      target: "kunder",
      headline: "Finn kvalifiserte håndverkere i ditt område 🏡",
      primaryText: `Trenger du en elektriker, rørlegger eller tømrer?

Med Håndtverkeren får du:

✅ Kun verifiserte og kvalifiserte fagfolk
✅ Flere tilbud fra lokale håndverkere
✅ Sammenlign priser og anmeldelser
✅ Direkte chat med leverandører
✅ Trygg betaling og kvalitetsgaranti

Legg ut din jobb på 2 minutter - helt gratis! 👉`,
      callToAction: "Legg ut jobb",
      imageDescription: "Bilde: Fornøyd kunde som mottar tilbud på mobil, håndverker i bakgrunnen",
      budget: "600-1200 kr/dag",
      duration: "14-30 dager"
    },
    {
      id: "kunde-2",
      target: "kunder",
      headline: "Akutt behov for håndverker? 🚨",
      primaryText: `Vi hjelper deg - raskt!

Legg ut din jobb, motta tilbud samme dag.

⚡ Rask respons
🏆 Kvalifiserte fagfolk
💬 Direktekommunikasjon
💰 Konkurransedyktige priser

HELT GRATIS Å LEGGE UT!

Swipe opp for å komme i gang! 👆`,
      callToAction: "Legg ut jobb",
      imageDescription: "Vertikal story (1080x1920): Dramatisk bilde av vannlekkasje/elektrisk problem med 'FÅ HJELP NÅ' overlay",
      budget: "400-800 kr/dag",
      duration: "7-14 dager"
    },
    {
      id: "kunde-3",
      target: "kunder",
      headline: "Få jobben gjort på 1-2-3! 📝",
      primaryText: `Å finne riktig håndverker har aldri vært enklere.

Swipe for å se hvordan det fungerer 👉

Gratis å legge ut! Ingen kostnader før du velger tilbud.`,
      callToAction: "Kom i gang",
      imageDescription: `Carousel med 3 steg:
1. "1️⃣ Beskriv jobben" - Enkelt skjema
2. "2️⃣ Motta tilbud" - Flere tilbud sammenstilt
3. "3️⃣ Velg håndverker" - Chat og booking`,
      budget: "500-1000 kr/dag",
      duration: "14-21 dager"
    },
    {
      id: "kunde-4",
      target: "kunder",
      headline: "Vårpuss? Få hjelp fra profesjonelle! 🌸",
      primaryText: `Våren er her - på tide med vedlikehold av boligen?

Få tilbud på:
🏡 Maling og fasadearbeid
🪴 Hagearbeid og uteplasser
🔧 Vedlikehold og reparasjoner
⚡ Elektriske installasjoner
🚰 Rørleggerarbeid

Legg ut din jobb gratis og motta flere tilbud fra verifiserte fagfolk i ditt område!

Spar tid og penger - start i dag! 👉`,
      callToAction: "Legg ut jobb",
      imageDescription: "Bilde: Vakkert oppusset hjem i vårlig setting, lyse farger",
      budget: "800-1500 kr/dag",
      duration: "30-60 dager"
    },
    {
      id: "kunde-5",
      target: "kunder",
      headline: "Du startet en forespørsel hos oss! ⏰",
      primaryText: `Hei igjen! 👋

Vi la merke til at du startet en jobbforespørsel, men ikke fullførte den.

Trenger du hjelp? Vi gjør det enkelt:
✅ 2 minutter å legge ut
✅ Gratis og uforpliktende
✅ Motta tilbud samme dag
✅ Sammenlign priser og anmeldelser

Fullfør din forespørsel nå - kvalifiserte håndverkere venter! 👉`,
      callToAction: "Fullfør forespørsel",
      imageDescription: "Bilde: Friendly reminder-stil med Håndtverkeren-logo og checkmarks",
      budget: "200-400 kr/dag",
      duration: "7 dager"
    }
  ];

  const filteredAds = selectedTarget === "all" 
    ? adTemplates 
    : adTemplates.filter(ad => ad.target === selectedTarget);

  const leverandorCount = adTemplates.filter(ad => ad.target === "leverandører").length;
  const kundeCount = adTemplates.filter(ad => ad.target === "kunder").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50">
      <Header variant="simple" title="Facebook Markedsføring" onBack={() => navigate("/admin")} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-blue-500" />
            Facebook Markedsføring
          </h1>
          <p className="text-gray-600">
            Ferdiglagde annonsemaler for å rekruttere leverandører og kunder
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-50 rounded-lg">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-3xl font-bold text-gray-900">{adTemplates.length}</span>
            </div>
            <p className="text-sm font-medium text-gray-600">Totalt annonser</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-50 rounded-lg">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-3xl font-bold text-gray-900">{leverandorCount}</span>
            </div>
            <p className="text-sm font-medium text-gray-600">Leverandør-annonser</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-orange-50 rounded-lg">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
              <span className="text-3xl font-bold text-gray-900">{kundeCount}</span>
            </div>
            <p className="text-sm font-medium text-gray-600">Kunde-annonser</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-8">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-700">Filtrer målgruppe:</span>
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedTarget("all")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedTarget === "all"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Alle ({adTemplates.length})
              </button>
              <button
                onClick={() => setSelectedTarget("leverandører")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedTarget === "leverandører"
                    ? "bg-green-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Leverandører ({leverandorCount})
              </button>
              <button
                onClick={() => setSelectedTarget("kunder")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedTarget === "kunder"
                    ? "bg-orange-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Kunder ({kundeCount})
              </button>
            </div>
          </div>
        </div>

        {/* Ad Templates */}
        <div className="space-y-6">
          {filteredAds.map((ad) => (
            <div
              key={ad.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* Header */}
              <div className={`p-6 border-b border-gray-200 ${
                ad.target === "leverandører" 
                  ? "bg-gradient-to-r from-green-50 to-emerald-50" 
                  : "bg-gradient-to-r from-orange-50 to-amber-50"
              }`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{ad.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        ad.target === "leverandører"
                          ? "bg-green-100 text-green-800"
                          : "bg-orange-100 text-orange-800"
                      }`}>
                        {ad.target === "leverandører" ? "🔧 Leverandører" : "🏡 Kunder"}
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                        {ad.format === "feed" ? "📱 Feed" : ad.format === "story" ? "📸 Story" : "🎠 Carousel"}
                      </span>
                    </div>
                    <div className="flex gap-4 text-sm text-gray-600">
                      <span>💰 {ad.budget}</span>
                      <span>⏱️ {ad.duration}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Left: Ad Copy */}
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-sm font-semibold text-gray-700">📌 Overskrift:</label>
                        <button
                          onClick={() => copyToClipboard(ad.headline, `${ad.id}-headline`)}
                          className="flex items-center gap-1 px-3 py-1 text-xs font-medium text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                        >
                          {copiedId === `${ad.id}-headline` ? (
                            <>
                              <CheckCircle className="w-3 h-3" />
                              Kopiert!
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              Kopier
                            </>
                          )}
                        </button>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <p className="font-medium text-gray-900">{ad.headline}</p>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-sm font-semibold text-gray-700">📝 Primærtekst:</label>
                        <button
                          onClick={() => copyToClipboard(ad.primaryText, `${ad.id}-text`)}
                          className="flex items-center gap-1 px-3 py-1 text-xs font-medium text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                        >
                          {copiedId === `${ad.id}-text` ? (
                            <>
                              <CheckCircle className="w-3 h-3" />
                              Kopiert!
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              Kopier
                            </>
                          )}
                        </button>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 max-h-64 overflow-y-auto">
                        <p className="text-gray-900 whitespace-pre-line">{ad.primaryText}</p>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-gray-700 block mb-2">🎯 Call-to-action:</label>
                      <div className="bg-blue-600 text-white rounded-lg p-3 text-center font-semibold">
                        {ad.callToAction}
                      </div>
                    </div>
                  </div>

                  {/* Right: Visual Guidelines */}
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-semibold text-gray-700 block mb-2">🎨 Visuell guide:</label>
                      <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-200">
                        <p className="text-sm text-gray-800 leading-relaxed">{ad.imageDescription}</p>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <Target className="w-4 h-4" />
                        Målgruppeinnstillinger:
                      </h4>
                      <div className="space-y-2 text-sm text-gray-700">
                        {ad.target === "leverandører" ? (
                          <>
                            <p><strong>Alder:</strong> 25-65 år</p>
                            <p><strong>Interesser:</strong> Håndverk, bygg, små bedrifter, entreprenørskap</p>
                            <p><strong>Jobbområde:</strong> Byggebransjen, håndverkere, rørleggere, elektrikere, tømrere</p>
                            <p><strong>Lokasjon:</strong> Norge (alle fylker)</p>
                            <p><strong>Språk:</strong> Norsk</p>
                          </>
                        ) : (
                          <>
                            <p><strong>Alder:</strong> 25-65 år</p>
                            <p><strong>Interesser:</strong> Bolig, oppussing, hjemmeforbed­ring, innredning</p>
                            <p><strong>Atferd:</strong> Huseiere, personer som nylig har flyttet</p>
                            <p><strong>Lokasjon:</strong> Norge (alle fylker)</p>
                            <p><strong>Språk:</strong> Norsk</p>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                        💡 Tips:
                      </h4>
                      <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                        <li>Test A/B med ulike overskrifter</li>
                        <li>Bruk høykvalitets bilder</li>
                        <li>Følg opp med retargeting</li>
                        <li>Optimaliser basert på CTR</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  <span className="font-medium">Anbefalt URL:</span> 
                  <span className="ml-2 font-mono bg-white px-2 py-1 rounded border border-gray-200">
                    {ad.target === "leverandører" 
                      ? "handtverkeren.no/pilot" 
                      : "handtverkeren.no/legg-ut-jobb"}
                  </span>
                </div>
                <button
                  onClick={() => {
                    const fullText = `OVERSKRIFT:\n${ad.headline}\n\nPRIMÆRTEKST:\n${ad.primaryText}\n\nCALL-TO-ACTION:\n${ad.callToAction}\n\nVISUELL GUIDE:\n${ad.imageDescription}`;
                    copyToClipboard(fullText, `${ad.id}-all`);
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  {copiedId === `${ad.id}-all` ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Alt kopiert!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Kopier alt
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Guide Section */}
        <div className="mt-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl shadow-lg p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">📚 Slik bruker du annonsene</h3>
          <ol className="space-y-3 text-blue-50">
            <li><strong>1.</strong> Velg annonse basert på målgruppe (leverandører/kunder)</li>
            <li><strong>2.</strong> Klikk "Kopier" for å kopiere tekst til utklippstavlen</li>
            <li><strong>3.</strong> Gå til Facebook Ads Manager (business.facebook.com/adsmanager)</li>
            <li><strong>4.</strong> Opprett ny kampanje → Velg mål (Trafikk eller Konverteringer)</li>
            <li><strong>5.</strong> Lim inn overskrift og primærtekst</li>
            <li><strong>6.</strong> Last opp bilde basert på "Visuell guide"</li>
            <li><strong>7.</strong> Sett målgruppe, budsjett og varighet som anbefalt</li>
            <li><strong>8.</strong> Publiser og overvåk resultater!</li>
          </ol>
        </div>

        {/* Visual Assets Section */}
        <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
            <Download className="w-6 h-6 text-blue-500" />
            Trenger du bilder?
          </h3>
          <p className="text-gray-600 mb-6">
            Last ned profesjonelle Facebook-assets (cover, profil, annonser) fra logo-siden vår.
          </p>
          <button
            onClick={() => navigate("/facebook-ressurser")}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-600 transition-all shadow-md hover:shadow-lg"
          >
            Gå til Facebook Assets →
          </button>
        </div>
      </div>
    </div>
  );
}