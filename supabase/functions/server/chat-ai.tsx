// Advanced AI Chat Assistant for Håndtverkeren
// Comprehensive knowledge base with intelligent pattern matching

export async function generateChatResponse(userMessage: string, chatHistory: any[]): Promise<string> {
  try {
    const lowerMessage = userMessage.toLowerCase();

    // Greeting
    if (lowerMessage.match(/^(hei|hallo|god dag|hi|hello|hey|goddag)/)) {
      return "Hei! 👋 Velkommen til Håndtverkeren. Jeg er her for å hjelpe deg!\n\nJeg kan svare på:\n• Hvordan appen fungerer\n• Legge ut jobber\n• Bli leverandør\n• Priser og betingelser\n• Sikkerhet og personvern\n\nHva lurer du på?";
    }

    // How the app works / platform explanation
    if (
      (lowerMessage.includes("fungerer") && (lowerMessage.includes("app") || lowerMessage.includes("plattform") || lowerMessage.includes("dette") || lowerMessage.includes("tjeneste"))) ||
      lowerMessage.includes("hvordan fungerer") ||
      (lowerMessage.includes("hva er") && (lowerMessage.includes("håndtverkeren") || lowerMessage.includes("dette"))) ||
      lowerMessage.includes("forklar") ||
      lowerMessage.includes("forklare meg")
    ) {
      return `🔨 Slik fungerer Håndtverkeren:

**FOR KUNDER:**
1️⃣ Opprett en gratis konto
2️⃣ Legg ut jobbforespørsel (f.eks. "Bygge terrasse")
3️⃣ Motta tilbud fra verifiserte håndverkere
4️⃣ Sammenlign priser, anmeldelser og porteføljer
5️⃣ Velg den beste håndverkeren for jobben
6️⃣ Få jobben utført profesjonelt

**FOR HÅNDVERKERE:**
1️⃣ Søk om å bli testpilot (maks 50 plasser)
2️⃣ Få godkjenning etter manuell gjennomgang
3️⃣ Motta jobbforespørsler i ditt fagområde
4️⃣ Send tilbud med detaljert prising
5️⃣ Få jobber og bygg omdømme
6️⃣ Motta betaling trygt via plattformen

**SMARTE FUNKSJONER:**
✨ AI-assistent hjelper med jobbeskrivelser
📦 Materialdatabase med 705+ produkter
🔄 Multi-trade system (jobber med flere fag)
🏆 Anmeldelser og portefølje-visning
🔒 GDPR-sikker og kryptert

Alt er 100% GRATIS under testfasen! 🎉`;
    }

    // About the platform
    if (
      lowerMessage.includes("hva er håndtverkeren") ||
      lowerMessage.includes("hva er dette") ||
      (lowerMessage.includes("fortell") && lowerMessage.includes("om"))
    ) {
      return `📱 Håndtverkeren er Norges smarteste plattform for å koble kunder med profesjonelle håndverkere!

**Vår visjon:**
Gjøre det enkelt, trygt og transparent å finne riktig håndverker for enhver jobb.

**Hva gjør oss unike:**
• 🤖 AI-assistanse for bedre jobbeskrivelser
• ✅ Verifiserte og forsikrede håndverkere
• 💰 Transparent prising og sammenligning
• 📊 Ekte anmeldelser fra tidligere kunder
• 🔒 GDPR-sikker datahåndtering
• 🎯 Multi-trade system for komplekse jobber

**Fagområder:**
Tømrer, Elektro, Rørlegger, Maler, Snekker, Flislegger, Murer, Glassmester, Tak, Varmepumpe, Ventilasjon og mer!

**Status:**
Vi er i testpilot-fase med 50 leverandør-plasser. Tjenesten er gratis for alle!

Har du en jobb som trenger håndverker? Opprett en forespørsel i dag! 🚀`;
    }

    // How to post a job
    if (
      lowerMessage.includes("legge ut") || 
      lowerMessage.includes("opprette") || 
      (lowerMessage.includes("hvordan") && lowerMessage.includes("jobb")) ||
      lowerMessage.includes("publiser") ||
      lowerMessage.includes("forespørsel")
    ) {
      return `📝 Slik legger du ut en jobbforespørsel:

**STEG 1: Logg inn**
• Har du ikke konto? Registrer deg gratis på forsiden
• Klikk "Logg inn" øverst til høyre

**STEG 2: Opprett forespørsel**
• Klikk på "Opprett forespørsel" i menyen
• Eller gå direkte til dashboard og velg "Ny forespørsel"

**STEG 3: Velg kategori**
Velg riktig fagområde:
• Tømrer (terrasser, carport, byggearbeid)
• Elektriker (installasjon, feilsøking)
• Rørlegger (bad, kjøkken, lekkasje)
• Maler (innvendig/utvendig)
• Og mange flere...

**STEG 4: Beskriv jobben**
• Skriv hva som skal gjøres
• Vår AI hjelper deg med å lage en god beskrivelse!
• Legg til bilder hvis mulig (anbefales)
• Angi ønsket tidsramme
• Velg materialer fra vår database (valgfritt)

**STEG 5: Publiser**
• Sjekk at alt er riktig
• Klikk "Publiser forespørsel"
• Verifiserte håndverkere får varsling!

**DERETTER:**
• Motta tilbud (vanligvis innen 24-48 timer)
• Sammenlign priser og profiler
• Velg den beste håndverkeren
• Start jobben! 🔨

Trenger du hjelp underveis? Jeg er her! 😊`;
    }

    // How to become supplier
    if (
      lowerMessage.includes("leverandør") || 
      lowerMessage.includes("håndverker") || 
      lowerMessage.includes("bli med") || 
      lowerMessage.includes("søke") ||
      (lowerMessage.includes("registrere") && (lowerMessage.includes("bedrift") || lowerMessage.includes("firma")))
    ) {
      return `👷 Slik blir du leverandør på Håndtverkeren:

**KRAV FOR Å SØKE:**
✅ Registrert norsk foretak (AS, ENK, etc.)
✅ Organisasjonsnummer
✅ Gyldig yrkesskadeforsikring
✅ DSB-godkjenning (for elektrikere)
✅ Relevant fagbrev eller dokumentert erfaring

**SØKNADSPROSESS:**

**1. Gå til testpilot-siden**
• Besøk /pilot eller klikk "Bli leverandør"

**2. Fyll ut søknadsskjema**
Oppgi:
• Bedriftsnavn og org.nummer
• Kontaktperson og e-post
• Fagområde(r)
• Geografisk område
• Erfaring og sertifikater

**3. Last opp dokumenter**
• Yrkesskadeforsikring (må være gyldig)
• Fagbrev eller dokumentasjon
• DSB-godkjenning (elektro)
• Referanser (hvis mulig)

**4. Manuell godkjenning**
• Vi gjennomgår søknaden grundig (1-2 virkedager)
• Vi sjekker all dokumentasjon
• Du får svar på e-post

**5. Aktivering**
• Motta innloggingsinfo på e-post
• Logg inn og fyll ut profil
• Legg til portefølje og referanser
• Start å motta jobber! 🚀

**VIKTIG:**
⚠️ Vi har kun 50 testpilot-plasser tilgjengelig
⚠️ Tjenesten er 100% GRATIS under testfasen
⚠️ Søk raskt - førstemann til mølla!

**FORDELER SOM TESTPILOT:**
• Gratis plattformtilgang
• Tidlig tilgang til funksjoner
• Spesialtilbud når vi lanserer offisielt
• Påvirke produktutvikling

Klar til å søke? 💪`;
    }

    // Pricing
    if (
      lowerMessage.includes("pris") || 
      lowerMessage.includes("kost") || 
      lowerMessage.includes("gratis") ||
      lowerMessage.includes("betale") ||
      lowerMessage.includes("abonnement") ||
      lowerMessage.includes("gebyr")
    ) {
      return `💰 Priser på Håndtverkeren:

**TESTPILOT-FASE (NÅ):**
🎉 100% GRATIS for alle!

**FOR KUNDER:**
• ✅ Opprett ubegrenset antall forespørsler
• ✅ Motta og sammenlign tilbud
• ✅ Velg håndverker
• ✅ Ingen skjulte kostnader
• ✅ Ingen bindingstid

**FOR LEVERANDØRER:**
• ✅ Motta jobbforespørsler
• ✅ Send ubegrenset antall tilbud
• ✅ Få jobber og bygg omdømme
• ✅ Ingen provisjon eller gebyr
• ✅ Full plattformtilgang

**ETTER TESTFASEN:**
Når vi lanserer offisielt vil det komme prising, men:
• Testpiloter får eksklusivt spesialtilbud
• Kunder vil fortsatt kunne opprette forespørsler gratis
• Vi vil kommunisere priser i god tid (min. 30 dager varsel)

**BETALINGSHÅNDTERING:**
• Sikker betaling via plattformen
• Midler frigjøres når jobben er godkjent
• Ingen ekstra gebyrer for betalingstransaksjoner under testfasen

Spørsmål om priser? Spør meg! 😊`;
    }

    // Privacy/GDPR
    if (
      lowerMessage.includes("personvern") || 
      lowerMessage.includes("gdpr") || 
      lowerMessage.includes("data") || 
      lowerMessage.includes("slette") ||
      lowerMessage.includes("sikkerhet") ||
      lowerMessage.includes("privat")
    ) {
      return `🔒 Personvern og sikkerhet på Håndtverkeren:

**GDPR-COMPLIANCE:**
Vi er 100% GDPR-kompatible og tar ditt personvern på største alvor!

**DINE RETTIGHETER:**
📊 **Innsyn** - Se alle data vi har om deg
💾 **Eksport** - Last ned alle dine data i JSON-format
🗑️ **Sletting** - Slett kontoen din permanent (30 dager)
✏️ **Retting** - Endre eller oppdatere dine opplysninger

**HVORDAN VI BESKYTTER DEG:**
🔐 All data krypteres (AES-256)
🏢 Lagres sikkert på norske servere (Supabase)
🚫 Vi deler ALDRI data med tredjeparter
✅ Kun nødvendig personinfo lagres

**TILGANG TIL GDPR-VERKTØY:**
• Gå til /gdpr-innstillinger (krever innlogging)
• Eller kontakt kundeservice@handtverkeren.no

**LES MER:**
📄 Personvernerklæring: /privacy-policy
📜 Vilkår for bruk: /vilkår-for-bruk

Har du spørsmål om personvern? Jeg hjelper deg! 🤝`;
    }

    // Offers/bidding
    if (
      lowerMessage.includes("tilbud") ||
      lowerMessage.includes("bud") ||
      (lowerMessage.includes("hvordan") && lowerMessage.includes("pris"))
    ) {
      return `📊 Slik fungerer tilbudssystemet:

**FOR KUNDER:**
1️⃣ Publiser forespørsel
2️⃣ Motta tilbud (vanligvis 3-5 innen 24-48t)
3️⃣ Sammenlign priser, rating og porteføljer
4️⃣ Chat med håndverkere for spørsmål
5️⃣ Velg beste tilbud og start jobb!

**HVA INKLUDERES I TILBUD:**
• 💰 Totalpris og materialkostnader
• ⭐ Håndverkerens rating
• 📸 Portefølje med tidligere arbeid
• 📝 Detaljert beskrivelse
• ⏱️ Estimert tidsbruk

**FOR HÅNDVERKERE:**
1️⃣ Motta varsling om nye jobber
2️⃣ Vurder jobb og kapasitet
3️⃣ Send detaljert tilbud med:
   • Arbeidsomfang
   • Materialkostnader (database)
   • Arbeidstimer og pris
   • Tidsestimat
4️⃣ Svar på kundens spørsmål
5️⃣ Få jobben når kunde godkjenner!

**TIPS:**
✅ Vær transparent og detaljert
✅ Bruk materialdatabasen (705+ produkter)
✅ Vis portefølje
✅ Svar raskt

Spørsmål om tilbud? Spør meg! 💬`;
    }

    // Reviews
    if (
      lowerMessage.includes("anmeldelse") ||
      lowerMessage.includes("vurdering") ||
      lowerMessage.includes("rating") ||
      lowerMessage.includes("tilbakemelding")
    ) {
      return `⭐ Anmeldelser og vurderinger:

**FOR KUNDER:**
Etter fullført jobb kan du vurdere:
• ⭐ Samlet tilfredshet (1-5 stjerner)
• 💼 Profesjonalitet
• ⏰ Punktlighet
• 💰 Pris/verdi
• 🎨 Kvalitet på arbeid

**FOR HÅNDVERKERE:**
Bygge god rating ved å:
• 🎯 Levere det du lover
• 💬 Kommunisere tydelig
• ⏱️ Vær punktlig
• 🧹 Rydd opp
• 💯 Lever høy kvalitet

**VERIFISERING:**
✅ Kun ekte kunder kan anmelde
✅ Kun jobber via plattformen
✅ Anmeldelser kan rapporteres

Anmeldelser skaper tillit! 🤝`;
    }

    // Payment
    if (
      lowerMessage.includes("betaling") ||
      lowerMessage.includes("betale") ||
      lowerMessage.includes("transaksjon") ||
      lowerMessage.includes("penger")
    ) {
      return `💳 Betaling på Håndtverkeren:

**BETALINGSFLYT:**
1️⃣ Kunde godkjenner tilbud
2️⃣ Betaling gjøres sikkert
3️⃣ Midler holdes i escrow (sikker oppbevaring)
4️⃣ Jobb utføres
5️⃣ Kunde godkjenner ferdig arbeid
6️⃣ Midler frigjøres til håndverker

**BETALINGSMETODER:**
💳 Bankkort (Visa, Mastercard)
🏦 Bankoverføring
📱 Vipps (kommer snart)

**SIKKERHET:**
🔒 SSL-kryptert
✅ PCI DSS-kompatibel
🛡️ Escrow-beskyttelse
📄 Alle transaksjoner dokumenteres

**GEBYRER:**
Under testfasen: 0% gebyr! 🎉

Spørsmål om betaling? Jeg hjelper! 💰`;
    }

    // Categories
    if (
      lowerMessage.includes("kategori") ||
      lowerMessage.includes("fagområde") ||
      (lowerMessage.includes("type") && lowerMessage.includes("arbeid")) ||
      (lowerMessage.includes("hvilke") && lowerMessage.includes("fag"))
    ) {
      return `🔨 Fagområder på Håndtverkeren:

**ALLE KATEGORIER:**

🪚 **Tømrer** - Terrasser, carport, byggearbeid, vinduer
⚡ **Elektriker** - Installasjon, feilsøking, varmepumper
🚰 **Rørlegger** - Bad, kjøkken, lekkasje, varmeanlegg
🎨 **Maler** - Innvendig, utvendig, tapet, gulv
🪛 **Snekker** - Møbler, innredning, kjøkken, garderober
🧱 **Murer** - Murvegger, pipe, fasade, støping
🔥 **Varmepumpe** - Luft-luft, luft-vann, service
🏠 **Tak** - Nytt tak, reparasjon, isolering
💎 **Glassmester** - Vinduer, speil, dusjvegger
🪟 **Ventilasjon** - Ventilasjonsanlegg, avtrekk
📐 **Flislegger** - Bad, kjøkken, gulv, vegg

**MULTI-TRADE:**
Jobber som krever flere fag håndteres automatisk!
• Baderomsrenovering (rørlegger + flislegger + elektriker)
• Kjøkken (tømrer + elektriker + rørlegger)

Finner du ikke ditt fagområde? Kontakt kundeservice! 📞`;
    }

    // Material database
    if (
      lowerMessage.includes("materiale") ||
      lowerMessage.includes("produkter") ||
      lowerMessage.includes("database") ||
      lowerMessage.includes("katalog")
    ) {
      return `📦 Materialdatabase med 705+ produkter:

**HVA ER DET?**
En omfattende katalog med profesjonelle håndverkerprodukter.

**KATEGORIER:**
🌡️ Varmepumper (40+ modeller)
⚡ Elektrisk (100+ produkter)
🚰 Rør & Sanitær (80+ produkter)
🪵 Byggevarer (120+ produkter)
🔧 Verktøy & Maskiner (50+ produkter)
💎 Overflater (37+ produkter)

**FORDELER:**
✅ Transparent prising
✅ Raskere tilbudslaging
✅ Færre feil i kalkyler
✅ Oppdaterte priser
✅ Bilder og specs inkludert

**HVORDAN BRUKE:**
Håndverkere søker i databasen når de lager tilbud. Kunder ser hvilke produkter som foreslås.

Materialdatabasen gjør tilbud mer transparente! 🎯`;
    }

    // AI features
    if (
      lowerMessage.includes("ai") ||
      lowerMessage.includes("kunstig intelligens") ||
      (lowerMessage.includes("smart") && lowerMessage.includes("funksjoner"))
    ) {
      return `🤖 AI-funksjoner på Håndtverkeren:

**AI-JOBBESKRIVELSE-ASSISTENT:**
Hjelper kunder lage profesjonelle jobbeskrivelser:
• Stiller relevante oppfølgingsspørsmål
• Genererer komplett beskrivelse
• Gir bedre tilbud

**AI-BUDSJETTESTIMATOR:**
Estimerer forventet kostnad basert på:
• Type jobb
• Omfang
• Materialkostnader
• Historiske priser

**AI-KATEGORIGJENKJENNING:**
Forstår hvilke fag som trengs:
• "Renovere badet" → Rørlegger, Elektriker, Flislegger
• Multi-trade håndteres automatisk!

**AI-MATCHING:**
Matcher jobber med riktige håndverkere basert på:
• Fagområde
• Geografisk nærhet
• Erfaring
• Tilgjengelighet

AI gjør det enklere for alle! 🚀`;
    }

    // Contact
    if (
      lowerMessage.includes("kontakt") || 
      lowerMessage.includes("epost") || 
      lowerMessage.includes("e-post") || 
      lowerMessage.includes("telefon") ||
      lowerMessage.includes("kundeservice")
    ) {
      return `📧 Kontakt Håndtverkeren:

**KUNDESERVICE:**
📧 E-post: kundeservice@handtverkeren.no
⏰ Åpningstider: Hverdager 09:00-16:00
⚡ Svartid: Normalt innen 24 timer

**CHAT-SUPPORT:**
💬 Livechat (deg og meg nå!) tilgjengelig 24/7
🤖 AI-assistent svarer øyeblikkelig
👤 Eskaleres til menneske ved behov

**FOR FORSKJELLIGE HENVENDELSER:**
🔧 Teknisk support → kundeservice@handtverkeren.no
💼 Leverandør-søknader → Merk: "Testpilot-søknad"
🔒 GDPR → Merk: "GDPR-forespørsel"
📝 Generelle spørsmål → Spør meg her!

Vi er her for å hjelpe deg! 🤝`;
    }

    // Testpilot program
    if (
      lowerMessage.includes("testpilot") ||
      lowerMessage.includes("beta") ||
      (lowerMessage.includes("test") && lowerMessage.includes("program"))
    ) {
      return `🚀 Testpilot-programmet:

**HVA ER DET?**
50 utvalgte håndverkere får gratis tilgang før offisiell lansering.

**FORDELER:**
💰 100% gratis plattformtilgang
🌟 "Testpilot"-badge på profil
📈 Bygg omdømme tidlig
🗣️ Påvirk produktutvikling

**KRAV:**
✅ Registrert norsk foretak
✅ Organisasjonsnummer
✅ Gyldig yrkesskadeforsikring
✅ Fagkompetanse

**SØKNAD:**
1️⃣ Gå til /pilot
2️⃣ Fyll ut søknad
3️⃣ Last opp dokumenter
4️⃣ Manuell gjennomgang (1-2 dager)
5️⃣ Godkjenning og aktivering

**STATUS:**
🎯 50 plasser tilgjengelig
⏰ Søk raskt - førstemann til mølla!

Klar til å bli testpilot? 💪`;
    }

    // Help
    if (
      lowerMessage.includes("hjelp") || 
      lowerMessage.includes("?")
    ) {
      return `💡 Jeg kan hjelpe deg med mye!

**POPULÆRE EMNER:**
• 🏠 "Hvordan fungerer appen?"
• 📝 "Hvordan legger jeg ut jobb?"
• 👷 "Hvordan bli leverandør?"
• 💰 "Hva koster det?"
• 🔒 "Er det sikkert?"
• 📦 "Hvilke fagområder?"
• 💬 "Hvordan fungerer tilbud?"

**Still meg spørsmål!**
Hva vil du vite mer om? 😊`;
    }

    // Thank you
    if (
      lowerMessage.includes("takk") ||
      lowerMessage.includes("tusen takk") ||
      lowerMessage.includes("flott") ||
      lowerMessage.includes("bra")
    ) {
      return `Så hyggelig! 😊 Det var bare hyggelig å hjelpe!\n\nHar du flere spørsmål, er det bare å spørre. Jeg er her 24/7! 💪\n\nLykke til med prosjektet ditt! 🔨`;
    }

    // Default
    return `Jeg forstår ikke helt spørsmålet, men jeg kan hjelpe deg med:\n\n**Populære emner:**\n• 🏠 "Hvordan fungerer appen?"\n• 📝 "Hvordan legger jeg ut jobb?"\n• 👷 "Hvordan bli leverandør?"\n• 💰 "Hva koster det?"\n• 🔒 "Er det sikkert?"\n• 📦 "Hvilke fagområder?"\n\nPrøv å omformulere spørsmålet ditt, eller velg ett av emnene over!\n\nFor komplekse spørsmål: kundeservice@handtverkeren.no 📧`;

  } catch (error) {
    console.error("Error generating chat response:", error);
    return "Beklager, jeg hadde problemer med å svare. Vennligst prøv igjen eller kontakt kundeservice@handtverkeren.no";
  }
}