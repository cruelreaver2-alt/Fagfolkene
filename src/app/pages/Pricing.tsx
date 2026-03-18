import { useState } from "react";
import { useNavigate } from "react-router";
import { Header } from "../components/Header";
import { Check, Star, Zap, Sparkles, Users, Brain, Rocket, Award } from "lucide-react";

export function Pricing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        {/* Hero Section */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-[#111827] mb-4">
            Bli testpilot - 100% gratis!
          </h1>
          <p className="text-base md:text-lg text-[#6B7280] max-w-2xl mx-auto px-4">
            Få tilgang til Håndtverkeren helt kostnadsfritt i testperioden
          </p>
        </div>

        {/* Pilot Call to Action */}
        <div className="mb-12 bg-gradient-to-br from-[#17384E] to-[#2a5570] rounded-2xl p-8 text-white text-center shadow-xl">
          <div className="flex justify-center mb-4">
            <Rocket className="w-16 h-16 text-[#E07B3E]" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">🚀 Søk testpilot-programmet nå!</h2>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Vi søker 50 håndverkere som vil være med å forme Norges nye håndverkerplattform
          </p>
          <button
            onClick={() => navigate("/pilot")}
            className="bg-[#E07B3E] text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#d16f35] transition-colors inline-flex items-center gap-2"
          >
            <Rocket className="w-5 h-5" />
            Bli testpilot
          </button>
        </div>

        {/* Customer Free Plan */}
        <div className="mb-12 md:mb-16">
          <div className="text-center mb-6 md:mb-8">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#17384E] to-[#2a5570] text-white px-4 py-2 rounded-full mb-4">
              <Users className="w-5 h-5" />
              <span className="font-semibold text-sm md:text-base">For kunder</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-[#111827]">Helt gratis å bruke</h2>
          </div>

          <div className="max-w-2xl mx-auto px-4">
            <div className="bg-white rounded-lg border-2 border-[#E07B3E] p-6 md:p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-[#E07B3E] text-white px-4 py-1 text-xs md:text-sm font-semibold">
                GRATIS
              </div>
              
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-[#111827] mb-2">Kunde</h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-5xl font-bold text-[#17384E]">0 kr</span>
                  <span className="text-[#6B7280]">/ for alltid</span>
                </div>
                <p className="text-[15px] text-[#6B7280]">
                  Opprett ubegrenset antall forespørsler og få tilbud fra verifiserte fagfolk
                </p>
              </div>

              <div className="mb-8">
                <p className="text-sm font-semibold text-[#111827] mb-3">Inkludert:</p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-[14px] text-[#111827]">Ubegrenset antall forespørsler</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-[14px] text-[#111827]">Motta tilbud fra verifiserte fagfolk</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-[14px] text-[#111827]">Sikker betaling med sperret konto</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-[14px] text-[#111827]">Chat direkte med fagfolk</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-[14px] text-[#111827]">Anmeldelser og vurderinger</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-[14px] text-[#111827]">Ingen skjulte kostnader</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => navigate("/registrering?role=kunde")}
                className="w-full h-14 bg-[#E07B3E] text-white rounded-lg font-semibold text-lg hover:bg-[#d16f35] transition-colors"
              >
                Kom i gang gratis
              </button>
            </div>
          </div>
        </div>

        {/* Supplier Testpilot Plan */}
        <div>
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#E07B3E] to-[#d16f35] text-white px-4 py-2 rounded-full mb-4">
              <Zap className="w-5 h-5" />
              <span className="font-semibold">For fagfolk / leverandører</span>
            </div>
            <h2 className="text-2xl font-bold text-[#111827] mb-2">Testpilot - 100% gratis!</h2>
            <p className="text-[15px] text-[#6B7280]">
              Ubegrenset tilgang i hele testperioden - ingen kostnader, ingen binding
            </p>
          </div>

          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-white rounded-lg border-2 border-[#E07B3E] p-6 md:p-8 relative shadow-xl overflow-hidden">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#E07B3E] text-white px-6 py-2 rounded-full text-sm font-semibold">
                🚀 TESTPILOT - KUN 50 PLASSER
              </div>

              <div className="mt-8 mb-6">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <Award className="w-8 h-8 text-[#E07B3E]" />
                  <h3 className="text-2xl md:text-3xl font-bold text-[#111827]">Testpilot</h3>
                </div>
                <div className="flex items-baseline justify-center gap-2 mb-4">
                  <span className="text-5xl md:text-6xl font-bold text-[#17384E]">GRATIS</span>
                </div>
                <p className="text-center text-[15px] text-[#6B7280] max-w-2xl mx-auto">
                  Få tilgang til alle premium-funksjoner helt kostnadsfritt i hele testperioden
                </p>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-500 rounded-xl p-6 mb-8">
                <div className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-green-900 mb-2 text-lg">
                      ✨ Dette får du som testpilot:
                    </h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <ul className="space-y-2 text-green-800">
                        <li className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-green-600" />
                          <span><strong>100% gratis</strong> - ingen kostnader</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-green-600" />
                          <span><strong>Ubegrenset</strong> antall kunder</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-green-600" />
                          <span><strong>Alle</strong> premium-funksjoner</span>
                        </li>
                      </ul>
                      <ul className="space-y-2 text-green-800">
                        <li className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-green-600" />
                          <span><strong>Prioritert</strong> support</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-green-600" />
                          <span><strong>Eksklusivt</strong> testpilot-badge</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-green-600" />
                          <span><strong>Ingen</strong> binding</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <p className="text-sm font-semibold text-[#111827] mb-4">🎯 Alle funksjoner inkludert:</p>
                <div className="grid md:grid-cols-2 gap-x-8 gap-y-3">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-[14px] text-[#111827]">Ubegrenset kundeforespørsler</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-[14px] text-[#111827]">Profesjonell tilbudskalkulator</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-[14px] text-[#111827]">Materialdatabase med 705+ produkter</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-[14px] text-[#111827]">AI-assistent for tilbudsskriving</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-[14px] text-[#111827]">Automatisk materialkostberegning</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-[14px] text-[#111827]">Chat med kunder</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-[14px] text-[#111827]">Porteføljesider med bilder</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-[14px] text-[#111827]">Avansert statistikk</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-[14px] text-[#111827]">Fremhevet profil</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-[14px] text-[#111827]">Prioritert kundeservice</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => navigate("/pilot")}
                className="w-full h-14 bg-[#E07B3E] text-white rounded-lg font-semibold text-lg hover:bg-[#d16f35] transition-colors flex items-center justify-center gap-2"
              >
                <Rocket className="w-5 h-5" />
                Bli testpilot nå
              </button>

              <p className="text-center text-xs text-gray-500 mt-4">
                Kun 50 plasser tilgjengelig • Ingen binding • 100% gratis
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}