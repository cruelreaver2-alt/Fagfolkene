import React from "react";
import { Shield, Lock, Eye, Download, Trash2, FileText, Mail, Clock, Database, Users } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#17384E] to-[#E07B3E] rounded-2xl p-8 mb-8 text-white">
          <div className="flex items-center gap-4 mb-4">
            <Shield className="w-12 h-12" />
            <div>
              <h1 className="text-3xl font-bold">Personvernerklæring</h1>
              <p className="text-gray-200 mt-1">Sist oppdatert: 18. mars 2026</p>
            </div>
          </div>
          <p className="text-gray-100">
            Håndtverkeren tar ditt personvern på alvor. Denne erklæringen beskriver hvordan vi samler inn, bruker og beskytter dine personopplysninger i samsvar med GDPR.
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-lg p-8 space-y-8">
          
          {/* 1. Behandlingsansvarlig */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-6 h-6 text-[#17384E]" />
              <h2 className="text-2xl font-bold text-[#17384E]">1. Behandlingsansvarlig</h2>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              <p className="text-gray-700"><strong>Håndtverkeren AS</strong></p>
              <p className="text-gray-700">E-post: kundeservice@handtverkeren.no</p>
              <p className="text-gray-700">Organisasjonsnummer: [Ditt org.nr]</p>
            </div>
          </section>

          {/* 2. Hvilke opplysninger samler vi inn */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Database className="w-6 h-6 text-[#17384E]" />
              <h2 className="text-2xl font-bold text-[#17384E]">2. Hvilke opplysninger samler vi inn?</h2>
            </div>
            
            <div className="space-y-4">
              <div className="border-l-4 border-[#E07B3E] pl-4">
                <h3 className="font-semibold text-gray-900 mb-2">For alle brukere:</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Navn og e-postadresse</li>
                  <li>Passord (kryptert)</li>
                  <li>Opprettelsesdato</li>
                  <li>Innloggingshistorikk</li>
                </ul>
              </div>

              <div className="border-l-4 border-[#E07B3E] pl-4">
                <h3 className="font-semibold text-gray-900 mb-2">For leverandører (i tillegg):</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Bedriftsnavn og organisasjonsnummer</li>
                  <li>Telefonnummer</li>
                  <li>Fagkategori og kompetanseområder</li>
                  <li>Sertifikater og dokumentasjon (hvis lastet opp)</li>
                  <li>Profilbilde og portefølje (hvis lastet opp)</li>
                  <li>Vurderinger og anmeldelser</li>
                  <li>Tilbud og jobbhistorikk</li>
                </ul>
              </div>

              <div className="border-l-4 border-[#E07B3E] pl-4">
                <h3 className="font-semibold text-gray-900 mb-2">For kunder (i tillegg):</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Jobbforespørsler og beskrivelser</li>
                  <li>Adresse for jobbsted (kun når delt)</li>
                  <li>Bilder lastet opp i forbindelse med jobber</li>
                  <li>Meldinger og kommunikasjon med leverandører</li>
                  <li>Anmeldelser av leverandører</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 3. Lovlig grunnlag */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-6 h-6 text-[#17384E]" />
              <h2 className="text-2xl font-bold text-[#17384E]">3. Lovlig grunnlag for behandling</h2>
            </div>
            <div className="space-y-3 text-gray-700">
              <p><strong>Samtykke:</strong> Ved registrering samtykker du til at vi behandler dine personopplysninger.</p>
              <p><strong>Kontraktsinngåelse:</strong> Behandling er nødvendig for å oppfylle avtalen mellom deg og leverandører/kunder.</p>
              <p><strong>Rettslig forpliktelse:</strong> Noe informasjon (f.eks. regnskapsdata) må lagres i henhold til norsk lov.</p>
            </div>
          </section>

          {/* 4. Formål */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Eye className="w-6 h-6 text-[#17384E]" />
              <h2 className="text-2xl font-bold text-[#17384E]">4. Formål med behandlingen</h2>
            </div>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Tilby og administrere plattformens tjenester</li>
              <li>Matche kunder med kvalifiserte håndverkere</li>
              <li>Kommunikasjon mellom kunder og leverandører</li>
              <li>Behandle tilbud og avtaler</li>
              <li>Vise vurderinger og anmeldelser</li>
              <li>Forbedre plattformen og brukeropplevelsen</li>
              <li>Sende viktige varsler om kontoen din</li>
              <li>Forhindre svindel og misbruk</li>
            </ul>
          </section>

          {/* 5. Lagring */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-6 h-6 text-[#17384E]" />
              <h2 className="text-2xl font-bold text-[#17384E]">5. Hvor lenge lagrer vi opplysningene?</h2>
            </div>
            <div className="space-y-3">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="font-semibold text-blue-900 mb-2">Aktive kontoer:</p>
                <p className="text-blue-800 text-sm">Data lagres så lenge kontoen er aktiv.</p>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="font-semibold text-blue-900 mb-2">Slettede kontoer:</p>
                <p className="text-blue-800 text-sm">Personopplysninger slettes innen 30 dager etter kontosletting, med unntak av data vi er lovpålagt å beholde (f.eks. regnskapsdata i 5 år).</p>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="font-semibold text-blue-900 mb-2">Anmeldelser:</p>
                <p className="text-blue-800 text-sm">Anonymiserte anmeldelser kan beholdes for transparens og troverdighet.</p>
              </div>
            </div>
          </section>

          {/* 6. Deling med tredjeparter */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-6 h-6 text-[#17384E]" />
              <h2 className="text-2xl font-bold text-[#17384E]">6. Deling med tredjeparter</h2>
            </div>
            <div className="space-y-3 text-gray-700">
              <p><strong>Vi deler IKKE dine personopplysninger til kommersielle formål.</strong></p>
              <p className="mt-3">Vi bruker følgende tjenesteleverandører:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li><strong>Supabase (database og autentisering):</strong> EU-basert databehandler</li>
                <li><strong>Resend (e-post):</strong> GDPR-kompatibel e-posttjeneste</li>
                <li><strong>Vercel (hosting):</strong> Infrastruktur i EU/Norge</li>
              </ul>
              <p className="mt-3">Alle tredjeparter har inngått databehandleravtaler og er GDPR-kompatible.</p>
            </div>
          </section>

          {/* 7. Sikkerhet */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Lock className="w-6 h-6 text-[#17384E]" />
              <h2 className="text-2xl font-bold text-[#17384E]">7. Hvordan beskytter vi dine data?</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="font-semibold text-green-900 mb-1">🔒 Kryptering</p>
                <p className="text-sm text-green-800">Alle passord er kryptert med bcrypt. Kommunikasjon skjer over HTTPS.</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="font-semibold text-green-900 mb-1">🛡️ Tilgangskontroll</p>
                <p className="text-sm text-green-800">Kun autoriserte personer har tilgang til data.</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="font-semibold text-green-900 mb-1">📊 Logging</p>
                <p className="text-sm text-green-800">Alle tilganger til sensitive data logges.</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="font-semibold text-green-900 mb-1">🔄 Backup</p>
                <p className="text-sm text-green-800">Regelmessige sikkerhetskopier for å beskytte mot datatap.</p>
              </div>
            </div>
          </section>

          {/* 8. Dine rettigheter */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-[#17384E]" />
              <h2 className="text-2xl font-bold text-[#17384E]">8. Dine rettigheter under GDPR</h2>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <Eye className="w-5 h-5 text-[#E07B3E] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Rett til innsyn</p>
                  <p className="text-sm text-gray-700">Du kan be om en kopi av alle personopplysninger vi har om deg.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <FileText className="w-5 h-5 text-[#E07B3E] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Rett til retting</p>
                  <p className="text-sm text-gray-700">Du kan oppdatere eller korrigere feil informasjon når som helst.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <Trash2 className="w-5 h-5 text-[#E07B3E] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Rett til sletting ("retten til å bli glemt")</p>
                  <p className="text-sm text-gray-700">Du kan slette kontoen din og alle personopplysninger.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <Download className="w-5 h-5 text-[#E07B3E] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Rett til dataportabilitet</p>
                  <p className="text-sm text-gray-700">Du kan eksportere alle dine data i et maskinlesbart format.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <Lock className="w-5 h-5 text-[#E07B3E] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Rett til begrensning</p>
                  <p className="text-sm text-gray-700">Du kan be om at vi begrenser behandlingen av dine data.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <Mail className="w-5 h-5 text-[#E07B3E] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Rett til å protestere</p>
                  <p className="text-sm text-gray-700">Du kan motsette deg visse typer databehandling.</p>
                </div>
              </div>
            </div>
          </section>

          {/* 9. Hvordan utøve rettighetene */}
          <section>
            <div className="bg-gradient-to-r from-[#17384E] to-[#E07B3E] rounded-lg p-6 text-white">
              <h2 className="text-xl font-bold mb-4">Hvordan utøve dine rettigheter?</h2>
              <div className="space-y-3">
                <p>For å be om innsyn, retting, sletting eller eksport av dine data:</p>
                <div className="bg-white/10 rounded-lg p-4">
                  <p className="font-semibold mb-2">Send e-post til:</p>
                  <a href="mailto:kundeservice@handtverkeren.no" className="text-white underline font-semibold">
                    kundeservice@handtverkeren.no
                  </a>
                  <p className="text-sm mt-2 text-gray-200">Vi svarer innen 30 dager i henhold til GDPR.</p>
                </div>
                <p className="text-sm">Du kan også logge inn og bruke innstillingene i dashboardet ditt for:</p>
                <ul className="text-sm list-disc list-inside space-y-1 ml-4">
                  <li>Oppdatere profilinformasjon</li>
                  <li>Eksportere alle dine data</li>
                  <li>Slette kontoen din</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 10. Cookies */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Database className="w-6 h-6 text-[#17384E]" />
              <h2 className="text-2xl font-bold text-[#17384E]">10. Cookies og sporing</h2>
            </div>
            <p className="text-gray-700 mb-3">
              Vi bruker kun nødvendige cookies for å holde deg innlogget og sikre funksjonalitet. Vi bruker IKKE sporings-cookies for markedsføring.
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="font-semibold text-blue-900 mb-1">Nødvendige cookies:</p>
              <p className="text-sm text-blue-800">Autentiseringscookies for innlogging (lagres kun så lenge du er innlogget).</p>
            </div>
          </section>

          {/* 11. Databrudd */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-[#17384E]" />
              <h2 className="text-2xl font-bold text-[#17384E]">11. Varsling om databrudd</h2>
            </div>
            <p className="text-gray-700">
              I tilfelle et databrudd som kan utgjøre en risiko for dine rettigheter, vil vi varsle deg innen 72 timer i henhold til GDPR artikkel 33 og 34.
            </p>
          </section>

          {/* 12. Klagerett */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-6 h-6 text-[#17384E]" />
              <h2 className="text-2xl font-bold text-[#17384E]">12. Klagerett</h2>
            </div>
            <p className="text-gray-700 mb-3">
              Dersom du mener vi ikke overholder personvernregelverket, har du rett til å klage til Datatilsynet:
            </p>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="font-semibold text-gray-900">Datatilsynet</p>
              <p className="text-sm text-gray-700">E-post: postkasse@datatilsynet.no</p>
              <p className="text-sm text-gray-700">Telefon: 22 39 69 00</p>
              <p className="text-sm text-gray-700">Web: <a href="https://www.datatilsynet.no" target="_blank" rel="noopener noreferrer" className="text-[#E07B3E] underline">www.datatilsynet.no</a></p>
            </div>
          </section>

          {/* 13. Endringer */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-6 h-6 text-[#17384E]" />
              <h2 className="text-2xl font-bold text-[#17384E]">13. Endringer i personvernerklæringen</h2>
            </div>
            <p className="text-gray-700">
              Vi kan oppdatere denne personvernerklæringen fra tid til annen. Ved vesentlige endringer vil vi varsle deg via e-post eller ved pålogging. Siste oppdateringsdato står alltid øverst i dokumentet.
            </p>
          </section>

          {/* Contact */}
          <section className="border-t pt-6">
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-6 text-center">
              <Mail className="w-10 h-10 text-[#E07B3E] mx-auto mb-3" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Spørsmål om personvern?</h3>
              <p className="text-gray-700 mb-4">Kontakt oss gjerne hvis du har spørsmål eller bekymringer</p>
              <a 
                href="mailto:kundeservice@handtverkeren.no"
                className="inline-flex items-center gap-2 bg-[#E07B3E] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#d16f35] transition-colors"
              >
                <Mail className="w-5 h-5" />
                kundeservice@handtverkeren.no
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
