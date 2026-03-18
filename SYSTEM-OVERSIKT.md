# 🛠️ HÅNDTVERKEREN - KOMPLETT SYSTEMOVERSIKT

> **Sist oppdatert:** 15. mars 2026  
> **Versjon:** 1.0  
> **Formål:** Master-dokumentasjon over alle funksjoner, komponenter og systemer

---

## 📋 INNHOLDSFORTEGNELSE

1. [Prosjektinfo](#prosjektinfo)
2. [Kategorier & Yrker](#kategorier--yrker)
3. [Databaser](#databaser)
4. [Kalkulatorer](#kalkulatorer)
5. [Backend-system](#backend-system)
6. [Frontend-sider](#frontend-sider)
7. [Autentisering](#autentisering)
8. [Abonnementer](#abonnementer)
9. [AI-funksjoner](#ai-funksjoner)
10. [E-post system](#e-post-system)
11. [Testpilot-program](#testpilot-program)
12. [Deployment](#deployment)

---

## 🎯 PROSJEKTINFO

### Plattformen
- **Navn:** Håndtverkeren
- **Type:** Norsk håndverkerplattform
- **Hovedfunksjoner:**
  - Kunder legger ut jobber
  - Leverandører får tilgang til jobber
  - Tilbudssystem med kalkulatorer
  - Meldingssystem
  - AI jobbassistent
  - Produktdatabase med 427+ produkter

### Design System
- **Primærfarge (mørkeblå):** `#17384E`
- **Sekundærfarge (varm brun):** `#E07B3E`
- **Fontfamilie:** Inter
- **Spacing enheter:** 8px
- **Responsivt:** Ja, fullt responsivt design
- **Språk:** Norsk (nb-NO)

---

## 🏗️ KATEGORIER & YRKER

### Komplette kategorier (må matche i hele systemet)

| Kategori ID | Visningsnavn | Status i product-database | Status i materials |
|-------------|--------------|---------------------------|-------------------|
| `trevare` | Tømrer | ✅ | ✅ |
| `ror` | Rørlegger | ✅ | ✅ |
| `elektrisk` | Elektro | ✅ | ✅ |
| `maling` | Maling | ✅ | ✅ |
| `entreprenor` | Entreprenør | ✅ | ⚠️ Mangler |
| `garasjeport` | Garasjeport | ✅ | ⚠️ Mangler |
| `varmepumpe` | Varmepumpe | ✅ | ⚠️ Mangler |
| `baderomsrenovering` | Baderomsrenovering | ⚠️ Case-feil | ⚠️ Mangler |
| `tak` | Taktekning | ⚠️ Mangler | ✅ |
| `fliser` | Flislegging | ⚠️ Mangler | ✅ |
| `murer` | Muring | ⚠️ Mangler | ✅ |
| `ventilasjon` | Ventilasjon | ⚠️ Mangler | ✅ |

### ⚠️ KRITISKE FIKSER NØDVENDIG:
1. **Baderomsrenovering:** Må fikses fra `'Baderomsrenovering'` til `'baderomsrenovering'` (lowercase)
2. **Legg til i product-database:** tak, fliser, murer, ventilasjon
3. **Legg til i materials:** varmepumpe, garasjeport, entreprenor, baderomsrenovering
4. **Legg til i CreateRequest dropdown:** baderomsrenovering (mangler nå!)

---

## 💾 DATABASER

### 1. Product Database (`/src/app/data/product-database.ts`)
**Formål:** Autocomplete-forslag for produktsøk når kunde oppretter forespørsel

**Antall produkter per kategori:**
- varmepumpe: ~170 produkter (Nibe, Mitsubishi, Panasonic, Daikin, LG, CTC, osv.)
- baderomsrenovering: ~60 produkter (Servanter, toaletter, dusjsett, fliser, skap)
- garasjeport: ~52 produkter (Crawford, Hörmann, Normstahl, Nassport)
- ror: ~49 produkter (Kjøkkenbatterier, varmtvannsberedere, rør)
- elektrisk: ~54 produkter (Stikkontakter, lysbrytere, LED, dimmere)
- maling: ~30 produkter (Jotun, Nordsjø, Beckers, Flügger)
- trevare: ~39 produkter (Terrassebord, panel, laminat, parkett)
- entreprenor: ~37 produkter (Pukk, sand, asfalt, dreneringsrør)

**Totalt: 427+ produkter**

**Funksjoner:**
```typescript
searchProducts(query: string, category: string): Product[]
getPopularProducts(category: string, limit: number): Product[]
filterProducts(category: string, filters: ProductFilters): Product[]
```

### 2. Materials Database (`/src/app/data/materials.tsx`)
**Formål:** Detaljerte materialer for tilbudsbyggeren med priser og coverage

**Kategorier:**
- tak: Takstein, undertak, papp, takrenner, festematerialer (100+ items)
- maling: Innendørs/utendørs maling, beis, lakk, primer (50+ items)
- trevare: Panel, gulv, terrassebord, lister (80+ items)
- elektrisk: Kabler, stikkontakter, brytere, lysarmatur (90+ items)
- ror: Rør, koblinger, sluk, armaturer (110+ items)
- fliser: Gulvfliser, veggfliser, fugmasse (45+ items)
- murer: Teglstein, blokker, mørtel, isolasjon (50+ items)
- ventilasjon: Aggregater, kanaler, spjeld (60+ items)

**Interface:**
```typescript
export interface Material {
  id: string;
  name: string;
  category: string;
  unit: string;
  pricePerUnit: number;
  coverage?: number; // m² per enhet
}

export interface SelectedMaterial {
  material: Material;
  quantity: number;
  customPrice?: number;
}
```

---

## 🧮 KALKULATORER

### Tilgjengelige kalkulatorer i OfferBuilder.tsx

#### 1. ✅ TAK (Roof Calculator)
**Features:**
- Taktype: Saltak / Valmtak
- Vinkelberegning (alternativ til manuell input)
- Taksteintyper: Monier, Braas, Koramic, osv.
- Endesten/frontstein toggle
- Stormklips intensitet: Standard / Medium / High
- Automatisk beregning av:
  - Takstein (inkl. spillfaktor)
  - Undertak/membran
  - Lekter og bæring
  - Stormklips
  - Takrenner og nedløp

#### 2. ✅ MALING (Painting Calculator)
**Features:**
- Areal-input eller lengde/bredde/høyde
- Automatisk beregning av:
  - Grunning
  - Toppmaling
  - Pensel, ruller, tape

#### 3. ✅ GULV (Flooring Calculator)
**Features:**
- Gulvtype: Laminat / Parkett / Vinyl
- Leggingsmønster: Rett / Diagonal / Fiskeben
- Toggles:
  - Inkluder gulvlist
  - Inkluder overgangslister
  - Fuktsikring
- Automatisk beregning av:
  - Gulvmateriale (+ spillfaktor basert på mønster)
  - Underlagsmatte
  - Gulvlist
  - Overgangslister
  - Fuktsikring

#### 4. ✅ TERRASSE/DEKK (Deck Calculator)
**Features:**
- Terrassebordtype
- Areal-input
- Automatisk beregning av:
  - Terrassebord
  - Bærebjelker
  - Skruer og festemateriell

#### 5. ✅ KLEDNING (Cladding Calculator)
**Features:**
- Kledningstype
- Areal-input
- Automatisk beregning av:
  - Kledningspanel
  - Vindsperre
  - Lekter
  - Festemidler

### ❌ MANGLENDE KALKULATORER

Disse bør legges til:
- **Varmepumpe** - Dimensjoneringskalkulator (basert på AI-DIMENSJONERING-VARMEPUMPE.md)
- **Elektrisk** - Stikkontakter/brytere per rom
- **Rør** - Rørføring og materialer
- **Baderomsfliser** - Vegg/gulv areal med spill

---

## 🖥️ BACKEND-SYSTEM

### Server: Hono v4 på Supabase Edge Functions
**Fil:** `/supabase/functions/server/index.tsx`

### Database: Supabase KV Store
**Fil:** `/supabase/functions/server/kv_store.tsx`

**Funksjoner:**
```typescript
get(key: string)
set(key: string, value: any)
del(key: string)
mget(keys: string[])
mset(entries: [string, any][])
mdel(keys: string[])
getByPrefix(prefix: string)
```

### API Endpoints

#### Autentisering
```
POST /make-server-8d200dba/auth/send-verification
POST /make-server-8d200dba/auth/verify-code
POST /make-server-8d200dba/auth/signup
POST /make-server-8d200dba/auth/login
POST /make-server-8d200dba/auth/logout
GET  /make-server-8d200dba/auth/user/:userId
```

#### Forespørsler (Requests)
```
POST /make-server-8d200dba/requests
GET  /make-server-8d200dba/requests
GET  /make-server-8d200dba/requests/:id
PUT  /make-server-8d200dba/requests/:id
DELETE /make-server-8d200dba/requests/:id
```

#### Meldinger
```
POST /make-server-8d200dba/messages
GET  /make-server-8d200dba/messages/:requestId
GET  /make-server-8d200dba/conversations/:userId
```

#### Tilbud (Offers)
```
POST /make-server-8d200dba/offers
GET  /make-server-8d200dba/offers/request/:requestId
GET  /make-server-8d200dba/offers/:offerId
PUT  /make-server-8d200dba/offers/:offerId
```

#### Abonnementer
```
POST /make-server-8d200dba/subscriptions
GET  /make-server-8d200dba/subscriptions/:userId
PUT  /make-server-8d200dba/subscriptions/:subscriptionId/cancel
```

#### Admin
```
POST /make-server-8d200dba/admin/invites
GET  /make-server-8d200dba/admin/invites
POST /make-server-8d200dba/admin/invites/:id/send
GET  /make-server-8d200dba/admin/users
PUT  /make-server-8d200dba/admin/users/:userId
DELETE /make-server-8d200dba/admin/users/:userId
```

#### AI Jobbassistent
```
POST /make-server-8d200dba/ai/job-questions
POST /make-server-8d200dba/ai/generate-description
POST /make-server-8d200dba/ai/estimate-budget
POST /make-server-8d200dba/ai/detect-secondary-trades
```

---

## 📄 FRONTEND-SIDER

### Routing: React Router Data Mode
**Fil:** `/src/app/routes.tsx`

### Sider (pages):

#### Offentlige sider
- `/` - Landing.tsx - Landing page med hero, features, CTA
- `/pilot` - Pilot.tsx - Testpilot-informasjon og påmelding
- `/priser` - Pricing.tsx - Abonnementsplaner (priser fjernet i testpilot)
- `/logg-inn` - Login.tsx - Kunde-innlogging
- `/leverandor-logg-inn` - SupplierLogin.tsx - Leverandør-innlogging
- `/registrer` - Signup.tsx - Ny bruker registrering
- `/facebook-ressurser` - FacebookAssets.tsx - Markedsføringsmateriale
- `/logo-nedlasting` - LogoDownload.tsx - Last ned logo-filer

#### Kunde-sider (Protected)
- `/kunde-dashboard` - CustomerDashboard.tsx - Kunde-oversikt
- `/opprett-forespørsel` - CreateRequest.tsx - Lag ny jobforespørsel (4-stegs wizard)
- `/onboarding-kunde` - OnboardingKunde.tsx - Kunde onboarding
- `/mine-forespørsler` - MyRequests.tsx - Se egne forespørsler
- `/mine-tilbud` - MyOffers.tsx - Mottatte tilbud fra leverandører
- `/kunde-profil` - CustomerProfile.tsx - Vis kundeprofil
- `/rediger-kunde-profil` - EditCustomerProfile.tsx - Rediger profil
- `/meldinger` - Messages.tsx - Chat med leverandører

#### Leverandør-sider (Protected)
- `/leverandor-dashboard` - SupplierDashboard.tsx - Leverandør-oversikt
- `/tilgjengelige-jobber` - AvailableJobs.tsx - Se tilgjengelige jobber
- `/bygg-tilbud/:jobId` - OfferBuilder.tsx - Bygg tilbud med kalkulatorer
- `/test-tilbudsbygger` - TestOfferBuilder.tsx - Test kalkulator-funksjonalitet
- `/leverandor-profil` - SupplierProfile.tsx - Vis leverandørprofil
- `/rediger-leverandor-profil` - EditSupplierProfile.tsx - Rediger profil
- `/meldinger` - Messages.tsx - Chat med kunder
- `/abonnement-innstillinger` - SubscriptionSettings.tsx - Administrer abonnement
- `/varsling-innstillinger` - NotificationPreferences.tsx - Varslings-preferanser
- `/varslinger` - NotificationCenter.tsx - Varseloversikt

#### Admin-sider
- `/admin` - AdminPanel.tsx - Admin-dashboard
- `/admin/invitasjoner` - AdminInvites.tsx - Administrer testpilot-invitasjoner
- `/admin/e-post-editor` - EmailTemplateEditor.tsx - Rediger e-post templates

#### Fellestjenester
- `/forespørsel/:id` - JobDetails.tsx - Vis detaljer om spesifikk jobb
- `/godkjenning/:id` - JobApproval.tsx - Godkjenn/avslå jobber (admin/auto)

---

## 🔐 AUTENTISERING

### System: Custom 6-digit verification code
**Context:** `/src/app/context/AuthContext.tsx`

### Flow:
1. Bruker oppgir e-post og navn
2. Backend sender 6-sifret kode til e-post via Resend API
3. Kode lagres i KV med 10 min utløp
4. Bruker oppgir kode
5. Backend verifiserer og oppretter/logger inn bruker
6. Session lagres i localStorage

### Brukerroller:
- `customer` - Kunde som legger ut jobber
- `supplier` - Leverandør/håndverker
- `admin` - Administrator

### Protected Routes:
**Component:** `/src/app/components/ProtectedRoute.tsx`

Sjekker:
- Om bruker er innlogget (userId exists)
- Om bruker har riktig rolle
- Redirecter til riktig innloggingsside hvis ikke

---

## 💳 ABONNEMENTER

### Testpilot-modus: AKTIV
**Konfigurert for:**
- 50 leverandør-testpiloter
- Ubegrenset antall kunder
- Alle priser fjernet fra /priser-siden
- Gratis tilgang til alle funksjoner

### Abonnementsplaner (Normal modus)

#### GRATIS
- Motta jobbforespørsler
- Se kundeforespørsler
- Grunnleggende profil

#### STANDARD (kr 299/mnd)
- Alt i Gratis
- Send tilbud til kunder
- Enkel tilbudskalkulator
- Meldinger med kunder
- Sertifisert badge

#### PRO (kr 599/mnd)
- Alt i Standard
- Prioritert visning
- Avanserte kalkulatorer
- Ubegrenset tilbud
- Detaljert statistikk
- Premium support

#### PREMIUM (kr 1299/mnd)
- Alt i Pro
- Topplassering
- Profesjonell tilbudskalkulator
- Materialdatabase
- AI-drevet jobbmatching
- Dedikert kundestøtte

### Poeng-system
- Leverandører bruker poeng for å svare på jobber
- 10 poeng per jobb
- Forhindrer spam og sikrer kvalitet

---

## 🤖 AI-FUNKSJONER

### 1. AI Jobbassistent
**Fil:** `/supabase/functions/server/ai-job-assistant.tsx`  
**Component:** `/src/app/components/AIJobAssistant.tsx`

**Features:**
- Dynamiske spørsmål basert på kategori
- Genererer jobbeskrivelser
- Estimerer budsjett
- Foreslår produkter

**OpenAI Integration:**
- Model: `gpt-4o-mini`
- Environment variable: `OPENAI_API_KEY` (allerede konfigurert)

### 2. Cross-trade Detector
**Fil:** `/supabase/functions/server/cross-trade-detector.tsx`

**Features:**
- Detekterer sekundære yrker basert på jobbeskrivelse
- Foreslår å opprette separate forespørsler
- Eksempel: "Bytte vindu" → detekterer behov for maler

### 3. AI Varmepumpe-dimensjonering
**Guide:** `/AI-DIMENSJONERING-VARMEPUMPE.md`

**Features:**
- Beregner nødvendig effekt basert på:
  - Boligareal
  - Isolasjonsstandard
  - Lokasjon/klimasone
  - Antall beboere
- Foreslår passende varmepumpemodeller

---

## 📧 E-POST SYSTEM

### Provider: Resend API
**Environment variable:** `RESEND_API_KEY` (allerede konfigurert)

### Templates:

#### 1. Verification Code Email
**Brukes ved:** Registrering og innlogging  
**Innhold:** 6-sifret verifiseringskode  
**Design:** Branded med Håndtverkeren logo og farger

#### 2. Testpilot Invitation
**Filer:**
- `/email-templates/testpilot-invitation.html` - HTML versjon
- `/email-templates/testpilot-invitation-text.txt` - Plain text
- `/email-templates/testpilot-invitation-outlook.html` - Outlook-optimalisert

**Brukes ved:** Admin sender invitasjon til testpilot

#### 3. Oppfølging og Reminder
**Filer:**
- `/email-templates/oppfolging-reminder.txt`
- `/email-templates/siste-sjanse.txt`

---

## 🧪 TESTPILOT-PROGRAM

### Konfigurering

**Antall:**
- 50 leverandør-piloter
- Ubegrenset kunder

**Registreringsflyt:**
1. Håndverker besøker `/pilot`
2. Registrerer e-post, navn, yrke
3. Admin godkjenner i `/admin/invitasjoner`
4. Admin sender invitasjon via e-post
5. Håndverker mottar unik lenke
6. Fullfører registrering

**Admin-funksjoner:**
- Se alle invitasjoner
- Filtrere etter status (Pending, Sent, Completed)
- Sende/re-sende invitasjoner
- Slette invitasjoner

### Marketing Kit
**Mappe:** `/email-templates/` og `/marketing-kampanjer/`

**Innhold:**
- Facebook-grafik (Story, Square, Landscape)
- E-post templates
- LinkedIn-meldinger
- 7-dagers markedsføringsplan
- Google Ads guide
- Meta Ads guide
- Budsjett-kalkulator

---

## 🚀 DEPLOYMENT

### Platform: Vercel
**Guide:** `/DEPLOYMENT_GUIDE.md`

### Custom Domain Setup
**Guides:**
- `/CUSTOM_DOMAIN_SETUP.md` - Fullstendig guide
- `/QUICK_START_CUSTOM_DOMAIN.md` - Hurtigstart

**DNS Konfigurering:**
```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### Environment Variables (Vercel)
```
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
```

### Backend (Supabase)
**Secrets konfigurert:**
- SUPABASE_URL
- SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY
- SUPABASE_DB_URL
- RESEND_API_KEY
- OPENAI_API_KEY

---

## 🧩 KOMPONENTER

### UI Components (`/src/app/components/ui/`)
Komplett shadcn/ui bibliotek:
- accordion, alert, avatar, badge, button
- calendar, card, carousel, chart, checkbox
- collapsible, command, context-menu, dialog, dropdown-menu
- form, input, label, popover, progress
- radio-group, scroll-area, select, separator, sheet
- skeleton, slider, switch, table, tabs
- textarea, toast, toggle, tooltip

### Custom Components (`/src/app/components/`)
- **Header.tsx** - Navigasjon med innlogget bruker-info
- **AIJobAssistant.tsx** - AI-assistent for jobboppretting
- **AutocompleteInput.tsx** - Autocomplete for produktsøk
- **CertificationBadge.tsx** - Vis sertifikater
- **CertificationDisplay.tsx** - Vis sertifikater
- **CertificationUpload.tsx** - Last opp sertifikater
- **LogoGenerator.tsx** - Generer logo-varianter
- **NotificationBell.tsx** - Varslings-klokke
- **ProductFilter.tsx** - Filtrer produkter
- **ProtectedRoute.tsx** - Beskytt ruter
- **TestPilotBanner.tsx** - Testpilot-banner
- **UpgradePrompt.tsx** - Oppgrader-prompt
- **ImageWithFallback.tsx** - Bilde med fallback (PROTECTED - ikke endre!)

---

## 📊 NØKKELSTATISTIKK

### Produkter og materialer
- **Totalt produkter:** 427+
- **Totalt materialer:** ~585+
- **Kategorier i product-database:** 8
- **Kategorier i materials-database:** 8
- **Totalt unike kategorier:** 12

### Kodebase
- **React komponenter:** ~50+
- **Backend endpoints:** ~35+
- **Databaser:** 1 (KV Store)
- **AI-integrasjoner:** 3 (OpenAI GPT-4o-mini)
- **Eksterne APIer:** 2 (Resend, OpenAI)

---

## ⚠️ KRITISKE FILER (IKKE ENDRE!)

Disse filene er beskyttet og må IKKE endres eller opprettes:
1. `/src/app/components/figma/ImageWithFallback.tsx`
2. `/pnpm-lock.yaml`
3. `/supabase/functions/server/kv_store.tsx`
4. `/utils/supabase/info.tsx`

---

## 🔧 PÅGÅENDE PROBLEMER (fikset 15. mars 2026)

### ✅ FIKSET: Chat-problem
**Problem:** Tom chat når leverandør klikker "Svar på jobb"  
**Løsning:** 
- Lagt til håndtering av `jobId` URL-parameter i Messages.tsx
- Oppretter virtuell conversation hvis den ikke eksisterer
- Henter jobbdetaljer og viser chat-grensesnitt
- Omfattende logging for debugging

### ⚠️ GJENSTÅENDE: Kategoriharmormisering
**Problem:** Inkonsekvente kategorier mellom databases  
**Nødvendige fikser:**
1. Endre `'Baderomsrenovering'` til `'baderomsrenovering'` i product-database.ts (43 forekomster)
2. Legg til baderomsrenovering i CreateRequest.tsx dropdown
3. Legg til manglende kategorier i begge databaser

---

## 📝 NOTATER

### Fremtidige forbedringer
- Legg til flere kalkulatorer (varmepumpe, elektrisk, rør, baderomsfliser)
- Utvid produktdatabase med flere merker og produkter
- Implementer real-time notifications med WebSocket
- Legg til filtrering og søk i materialdatabase
- Implementer favoritt-produkter funksjon
- Legg til produktsammenligning

### Testing
- Testbruker-guider finnes i `/TESTBRUKER-*.md` filer
- Testpilot-guide i `/TESTPILOT-LEVERANDOR-GUIDE.md`
- Admin-testing via `/admin` dashboard

---

## 📚 RELATERTE DOKUMENTER

- `/README.md` - Prosjekt README
- `/DEPLOYMENT_GUIDE.md` - Deployment guide
- `/CUSTOM_DOMAIN_SETUP.md` - Custom domain setup
- `/MULTI-TRADE-SYSTEM-GUIDE.md` - Multi-trade system guide
- `/AI-IMPLEMENTASJON-FERDIG.md` - AI implementation
- `/AI-DIMENSJONERING-VARMEPUMPE.md` - Varmepumpe dimensjonering
- `/TESTBRUKER-KUNDE-GUIDE.md` - Kunde testguide
- `/TESTPILOT-LEVERANDOR-GUIDE.md` - Leverandør testguide
- `/FACEBOOK_MARKETING_KIT.md` - Facebook marketing
- `/MARKETING-PAKKE-OVERSIKT.md` - Marketing oversikt

---

**SLUT TIL DOKUMENT**

Ved spørsmål eller problemer, referer til denne filen for full oversikt over systemet.
