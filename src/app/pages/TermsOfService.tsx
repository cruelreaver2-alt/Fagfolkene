import React from "react";
import { FileText, AlertTriangle, CheckCircle, XCircle } from "lucide-react";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#17384E] to-[#E07B3E] rounded-2xl p-8 mb-8 text-white">
          <div className="flex items-center gap-4 mb-4">
            <FileText className="w-12 h-12" />
            <div>
              <h1 className="text-3xl font-bold">Vilkår og betingelser</h1>
              <p className="text-gray-200 mt-1">Sist oppdatert: 18. mars 2026</p>
            </div>
          </div>
          <p className="text-gray-100">
            Ved å bruke Håndtverkeren aksepterer du disse vilkårene. Les dem nøye før du oppretter en konto.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 space-y-8">
          
          {/* 1. Aksept */}
          <section>
            <h2 className="text-2xl font-bold text-[#17384E] mb-4">1. Aksept av vilkår</h2>
            <p className="text-gray-700">
              Ved å opprette en konto eller bruke Håndtverkeren ("Plattformen") aksepterer du å være bundet av disse vilkårene. Dersom du ikke aksepterer vilkårene, skal du ikke bruke tjenesten.
            </p>
          </section>

          {/* 2. Definisjoner */}
          <section>
            <h2 className="text-2xl font-bold text-[#17384E] mb-4">2. Definisjoner</h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#E07B3E] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Plattformen:</p>
                  <p className="text-sm text-gray-700">Håndtverkeren-nettsiden og alle tilhørende tjenester</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#E07B3E] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Kunde:</p>
                  <p className="text-sm text-gray-700">Person som legger ut jobber og søker håndverkere</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#E07B3E] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Leverandør:</p>
                  <p className="text-sm text-gray-700">Registrert håndverker som tilbyr tjenester</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#E07B3E] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Jobb:</p>
                  <p className="text-sm text-gray-700">En forespørsel om håndverkertjenester lagt ut av kunde</p>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Testpilot-programmet */}
          <section>
            <h2 className="text-2xl font-bold text-[#17384E] mb-4">3. Testpilot-programmet</h2>
            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 mb-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-blue-600 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-blue-900 mb-2">Plattformen er i testfase</p>
                  <p className="text-sm text-blue-800">
                    Håndtverkeren er for tiden i en testpilot-fase med begrenset antall leverandører (maks 50). 
                    Under testfasen kan funksjonalitet endres, og vi kan ikke garantere 100% oppetid.
                  </p>
                </div>
              </div>
            </div>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Leverandører må søke om deltakelse og godkjennes manuelt</li>
              <li>Tjenesten er gratis under testfasen for alle deltakere</li>
              <li>Vi forbeholder oss retten til å avslutte testpiloter uten forvarsel ved brudd på vilkår</li>
              <li>Feedback og forbedringsforslag fra testpiloter er sterkt ønsket</li>
            </ul>
          </section>

          {/* 4. Registrering */}
          <section>
            <h2 className="text-2xl font-bold text-[#17384E] mb-4">4. Kontooregistrering</h2>
            <p className="text-gray-700 mb-3">Ved registrering forplikter du deg til å:</p>
            <div className="space-y-2">
              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-800">Oppgi korrekt og sannferdig informasjon</p>
              </div>
              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-800">Holde passordet ditt konfidensielt</p>
              </div>
              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-800">Oppdatere informasjon når den endres</p>
              </div>
              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-800">Varsle oss umiddelbart ved mistenkelig aktivitet</p>
              </div>
            </div>
            <p className="text-gray-700 mt-4">Du må være minimum 18 år for å registrere deg.</p>
          </section>

          {/* 5. Leverandørforpliktelser */}
          <section>
            <h2 className="text-2xl font-bold text-[#17384E] mb-4">5. Leverandørers forpliktelser</h2>
            <p className="text-gray-700 mb-3">Som leverandør forplikter du deg til å:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Ha nødvendige sertifiseringer, autorisasjoner og forsikringer</li>
              <li>Utføre arbeid i henhold til faglige standarder og norsk lovgivning</li>
              <li>Kommunisere profesjonelt og respektfullt med kunder</li>
              <li>Gi realistiske og ærlige tilbud</li>
              <li>Levere arbeid innen avtalt tid og budsjett</li>
              <li>Følge opp kundehenvendelser innen rimelig tid (maks 48 timer)</li>
              <li>Ikke be om direkte betaling utenfor plattformen under testfasen</li>
            </ul>
          </section>

          {/* 6. Kunders forpliktelser */}
          <section>
            <h2 className="text-2xl font-bold text-[#17384E] mb-4">6. Kunders forpliktelser</h2>
            <p className="text-gray-700 mb-3">Som kunde forplikter du deg til å:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Gi nøyaktige beskrivelser av jobben</li>
              <li>Behandle leverandører med respekt</li>
              <li>Kommunisere klart og rettidig</li>
              <li>Gi ærlige vurderinger basert på faktisk erfaring</li>
              <li>Ikke publisere falske eller misvisende jobbforespørsler</li>
              <li>Betale avtalt pris når jobben er ferdig (etter lansering av betalingssystem)</li>
            </ul>
          </section>

          {/* 7. Forbudt atferd */}
          <section>
            <h2 className="text-2xl font-bold text-[#17384E] mb-4">7. Forbudt atferd</h2>
            <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 mb-3">
              <div className="flex items-start gap-3">
                <XCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
                <p className="font-semibold text-red-900">Følgende er strengt forbudt:</p>
              </div>
            </div>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Svindel, bedrageri eller falsk fremstilling</li>
              <li>Trakassering, hatefulle ytringer eller diskriminering</li>
              <li>Publisering av falsk informasjon</li>
              <li>Deling av andres personopplysninger uten samtykke</li>
              <li>Bruk av bots eller automatiserte systemer</li>
              <li>Omgåelse av plattformens systemer</li>
              <li>Spam eller uønsket kommunikasjon</li>
              <li>Kopiering eller gjenbruk av plattformens innhold uten tillatelse</li>
            </ul>
          </section>

          {/* 8. Immaterielle rettigheter */}
          <section>
            <h2 className="text-2xl font-bold text-[#17384E] mb-4">8. Immaterielle rettigheter</h2>
            <p className="text-gray-700 mb-3">
              Alt innhold på plattformen (design, logo, tekst, kode) eies av Håndtverkeren AS og er beskyttet av opphavsrett.
            </p>
            <p className="text-gray-700">
              Innhold du laster opp (bilder, beskrivelser) forblir din eiendom, men du gir oss en ikke-eksklusiv lisens til å bruke det for å tilby tjenesten.
            </p>
          </section>

          {/* 9. Ansvarsbegrensning */}
          <section>
            <h2 className="text-2xl font-bold text-[#17384E] mb-4">9. Ansvarsbegrensning</h2>
            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6 mb-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0" />
                <div className="space-y-2 text-gray-800">
                  <p className="font-semibold text-yellow-900">Viktig informasjon:</p>
                  <p className="text-sm">Håndtverkeren er en formidlingsplattform. Vi er IKKE part i avtalen mellom kunde og leverandør.</p>
                </div>
              </div>
            </div>
            
            <p className="text-gray-700 mb-3">Vi er ikke ansvarlige for:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Kvaliteten på utført arbeid</li>
              <li>Forhold mellom kunde og leverandør</li>
              <li>Økonomiske tap som følge av bruk av plattformen</li>
              <li>Feil, mangler eller forsinkelser i tjenesten (testfase)</li>
              <li>Tap av data eller innhold</li>
              <li>Tredjeparters handlinger</li>
            </ul>

            <p className="text-gray-700 mt-4">
              Leverandører er selv ansvarlige for å ha korrekt forsikring og følge alle relevante lover og forskrifter.
            </p>
          </section>

          {/* 10. Vurderinger */}
          <section>
            <h2 className="text-2xl font-bold text-[#17384E] mb-4">10. Vurderinger og anmeldelser</h2>
            <p className="text-gray-700 mb-3">Vurderinger må:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Være basert på reell erfaring</li>
              <li>Være ærlige og sannferdige</li>
              <li>Ikke inneholde hatefulle eller støtende ytringer</li>
              <li>Ikke inneholde personopplysninger om andre</li>
            </ul>
            <p className="text-gray-700 mt-3">
              Vi forbeholder oss retten til å fjerne anmeldelser som bryter med disse retningslinjene.
            </p>
          </section>

          {/* 11. Betalinger */}
          <section>
            <h2 className="text-2xl font-bold text-[#17384E] mb-4">11. Betalinger og priser</h2>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-blue-900 font-semibold mb-2">Testfase - gratis:</p>
              <p className="text-sm text-blue-800">
                Under testpilot-programmet er alle tjenester gratis. Når plattformen lanseres offisielt, vil det innføres priser som vil bli kommunisert i god tid på forhånd.
              </p>
            </div>
          </section>

          {/* 12. Oppsigelse */}
          <section>
            <h2 className="text-2xl font-bold text-[#17384E] mb-4">12. Oppsigelse og avslutning</h2>
            <p className="text-gray-700 mb-3">
              Du kan når som helst slette kontoen din via innstillingene i dashboardet.
            </p>
            <p className="text-gray-700 mb-3">
              Vi kan suspendere eller avslutte kontoen din ved brudd på vilkårene, med eller uten forvarsel.
            </p>
            <p className="text-gray-700">
              Ved avslutning slettes dine personopplysninger i henhold til vår personvernerklæring.
            </p>
          </section>

          {/* 13. Endringer */}
          <section>
            <h2 className="text-2xl font-bold text-[#17384E] mb-4">13. Endringer i vilkår</h2>
            <p className="text-gray-700">
              Vi kan oppdatere disse vilkårene fra tid til annen. Ved vesentlige endringer vil vi varsle deg via e-post eller ved pålogging. Fortsatt bruk av plattformen etter endringer innebærer aksept av de nye vilkårene.
            </p>
          </section>

          {/* 14. Gjeldende lov */}
          <section>
            <h2 className="text-2xl font-bold text-[#17384E] mb-4">14. Gjeldende lov og verneting</h2>
            <p className="text-gray-700">
              Disse vilkårene er underlagt norsk lov. Eventuelle tvister skal løses i norske domstoler.
            </p>
          </section>

          {/* 15. Kontakt */}
          <section className="border-t pt-6">
            <h2 className="text-2xl font-bold text-[#17384E] mb-4">15. Kontakt</h2>
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-6">
              <p className="text-gray-700 mb-3">Spørsmål om vilkårene? Kontakt oss:</p>
              <div className="space-y-2">
                <p className="text-gray-900"><strong>E-post:</strong> kundeservice@handtverkeren.no</p>
                <p className="text-gray-900"><strong>Bedrift:</strong> Håndtverkeren AS</p>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
