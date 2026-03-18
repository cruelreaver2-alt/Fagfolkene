import { useState } from "react";
import { Download, ExternalLink } from "lucide-react";
import { copyToClipboard as safeCopyToClipboard } from "../utils/clipboard";

export function LogoGenerator() {
  const downloadSVG = (filename: string) => {
    const link = document.createElement('a');
    link.href = `/${filename}`;
    link.download = filename;
    link.click();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#17384E] mb-4">
            Håndtverkeren - Logo & Grafiske Ressurser
          </h1>
          <p className="text-lg text-gray-600">
            Last ned profesjonelle logoer og cover-bilder for sosiale medier
          </p>
        </div>

        {/* Profile Logo Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-[#17384E] mb-6 flex items-center gap-3">
            <span className="w-2 h-8 bg-[#E07B3E] rounded"></span>
            Profilbilde / Logo
          </h2>
          
          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">
            {/* Version 1 - Full Logo */}
            <div>
              <h3 className="font-semibold text-gray-700 mb-3">Versjon 1 - Komplett:</h3>
              <div className="border-4 border-gray-200 rounded-lg overflow-hidden bg-gray-100 p-2">
                <img 
                  src="/logo-profile.svg" 
                  alt="Håndtverkeren Logo Full"
                  className="w-full h-auto rounded-lg shadow-md"
                />
              </div>
              <button
                onClick={() => downloadSVG('logo-profile.svg')}
                className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-2 bg-[#17384E] text-white rounded-lg hover:bg-[#1f4a63] transition-colors text-sm"
              >
                <Download className="w-4 h-4" />
                Last ned SVG
              </button>
            </div>

            {/* Version 2 - Simple H */}
            <div>
              <h3 className="font-semibold text-gray-700 mb-3">Versjon 2 - Minimalistisk:</h3>
              <div className="border-4 border-gray-200 rounded-lg overflow-hidden bg-gray-100 p-2">
                <img 
                  src="/logo-simple.svg" 
                  alt="Håndtverkeren Logo Simple"
                  className="w-full h-auto rounded-lg shadow-md"
                />
              </div>
              <button
                onClick={() => downloadSVG('logo-simple.svg')}
                className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-2 bg-[#E07B3E] text-white rounded-lg hover:bg-[#c96a35] transition-colors text-sm"
              >
                <Download className="w-4 h-4" />
                Last ned SVG
              </button>
            </div>

            {/* Instructions */}
            <div className="lg:col-span-1 md:col-span-2">
              <h3 className="font-semibold text-gray-700 mb-3">Hvordan konvertere:</h3>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 h-full">
                <h4 className="font-semibold text-blue-900 mb-2 text-sm">
                  💡 SVG til PNG/JPG:
                </h4>
                <ol className="text-sm text-blue-800 space-y-2 list-decimal list-inside">
                  <li>Last ned SVG-filen</li>
                  <li>Gå til <a href="https://cloudconvert.com/svg-to-png" target="_blank" rel="noopener noreferrer" className="underline font-medium">cloudconvert.com</a></li>
                  <li>Last opp SVG</li>
                  <li>Velg størrelse (400x400 eller større)</li>
                  <li>Klikk "Convert" og last ned</li>
                </ol>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h4 className="font-semibold text-gray-700 mb-2 text-sm">
              📏 Anbefalte størrelser:
            </h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• <strong>Facebook/Instagram:</strong> 400 x 400 px (minimum) | 1000 x 1000 px (anbefalt)</li>
              <li>• <strong>LinkedIn:</strong> 400 x 400 px</li>
              <li>• <strong>Twitter/X:</strong> 400 x 400 px</li>
              <li>• <strong>Print/HD:</strong> 2000 x 2000 px eller større</li>
            </ul>
          </div>
        </div>

        {/* Facebook Cover Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-[#17384E] mb-6 flex items-center gap-3">
            <span className="w-2 h-8 bg-[#E07B3E] rounded"></span>
            Forsidebilde / Cover
          </h2>
          
          <div className="space-y-6">
            {/* Preview */}
            <div>
              <h3 className="font-semibold text-gray-700 mb-3">Forhåndsvisning:</h3>
              <div className="border-4 border-gray-200 rounded-lg overflow-hidden bg-gray-100 p-4">
                <img 
                  src="/logo-cover-facebook.svg" 
                  alt="Håndtverkeren Cover"
                  className="w-full h-auto rounded-lg shadow-md"
                />
              </div>
              <p className="text-sm text-gray-500 mt-2">
                820 x 312 piksler - Facebook cover standard
              </p>
            </div>

            {/* Download Options */}
            <div>
              <h3 className="font-semibold text-gray-700 mb-3">Last ned:</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <button
                  onClick={() => downloadSVG('logo-cover-facebook.svg')}
                  className="flex items-center justify-between px-6 py-4 bg-[#1877F2] text-white rounded-lg hover:bg-[#166FE5] transition-colors group"
                >
                  <span className="font-medium">Facebook (820x312)</span>
                  <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
                </button>

                <a
                  href="https://cloudconvert.com/svg-to-png"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-6 py-4 bg-[#E07B3E] text-white rounded-lg hover:bg-[#c96a35] transition-colors group"
                >
                  <span className="font-medium">Konverter til PNG →</span>
                  <ExternalLink className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>

              <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="font-semibold text-yellow-900 mb-2 text-sm">
                  📱 Tilpass til andre plattformer:
                </h4>
                <div className="text-sm text-yellow-800 space-y-2">
                  <p><strong>LinkedIn:</strong> Endre størrelse til 1128 x 191 px</p>
                  <p><strong>Twitter/X:</strong> Endre størrelse til 1500 x 500 px</p>
                  <p><strong>YouTube:</strong> Endre størrelse til 2560 x 1440 px</p>
                  <p className="text-xs mt-2 text-yellow-700">
                    💡 Bruk <a href="https://www.canva.com/create/facebook-covers/" target="_blank" rel="noopener noreferrer" className="underline">Canva</a> eller CloudConvert for å endre størrelse
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Instructions */}
        <div className="bg-gradient-to-br from-[#17384E] to-[#1f4a63] rounded-xl shadow-lg p-8 text-white">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <span className="w-2 h-8 bg-[#E07B3E] rounded"></span>
            Rask Guide: SVG til PNG/JPG
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 rounded-lg p-6 backdrop-blur">
              <div className="text-3xl font-bold text-[#E07B3E] mb-3">1</div>
              <h3 className="font-semibold mb-2">Last ned SVG</h3>
              <p className="text-sm text-white/80">
                Klikk på nedlastingsknappen over for å laste ned SVG-filen
              </p>
            </div>

            <div className="bg-white/10 rounded-lg p-6 backdrop-blur">
              <div className="text-3xl font-bold text-[#E07B3E] mb-3">2</div>
              <h3 className="font-semibold mb-2">Konverter Online</h3>
              <p className="text-sm text-white/80">
                Bruk CloudConvert.com eller Canva.com for å konvertere til PNG/JPG
              </p>
            </div>

            <div className="bg-white/10 rounded-lg p-6 backdrop-blur">
              <div className="text-3xl font-bold text-[#E07B3E] mb-3">3</div>
              <h3 className="font-semibold mb-2">Last opp</h3>
              <p className="text-sm text-white/80">
                Bruk den konverterte filen som profilbilde eller cover på sosiale medier
              </p>
            </div>
          </div>

          <div className="mt-6 bg-white/10 rounded-lg p-4 backdrop-blur">
            <h4 className="font-semibold mb-2">🔗 Nyttige lenker:</h4>
            <div className="flex flex-wrap gap-3 text-sm">
              <a 
                href="https://cloudconvert.com/svg-to-png" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1 bg-white/20 rounded hover:bg-white/30 transition-colors"
              >
                CloudConvert <ExternalLink className="w-3 h-3" />
              </a>
              <a 
                href="https://www.canva.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1 bg-white/20 rounded hover:bg-white/30 transition-colors"
              >
                Canva <ExternalLink className="w-3 h-3" />
              </a>
              <a 
                href="https://www.iloveimg.com/resize-image" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1 bg-white/20 rounded hover:bg-white/30 transition-colors"
              >
                iLoveIMG <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Brand Colors Reference */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-xl font-bold text-[#17384E] mb-4">
            🎨 Håndtverkeren Fargepalett
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-full h-24 bg-[#17384E] rounded-lg mb-2 border-2 border-gray-300"></div>
              <p className="font-mono text-sm font-semibold">#17384E</p>
              <p className="text-xs text-gray-500">Mørkeblå</p>
            </div>
            <div className="text-center">
              <div className="w-full h-24 bg-[#E07B3E] rounded-lg mb-2 border-2 border-gray-300"></div>
              <p className="font-mono text-sm font-semibold">#E07B3E</p>
              <p className="text-xs text-gray-500">Varm Brun</p>
            </div>
            <div className="text-center">
              <div className="w-full h-24 bg-white rounded-lg mb-2 border-2 border-gray-300"></div>
              <p className="font-mono text-sm font-semibold">#FFFFFF</p>
              <p className="text-xs text-gray-500">Hvit</p>
            </div>
            <div className="text-center">
              <div className="w-full h-24 bg-gray-100 rounded-lg mb-2 border-2 border-gray-300"></div>
              <p className="font-mono text-sm font-semibold">#F5F5F5</p>
              <p className="text-xs text-gray-500">Lys Grå</p>
            </div>
          </div>
        </div>

        {/* Pilot Recruitment Ads */}
        <div className="mt-8 bg-gradient-to-br from-[#E07B3E] to-[#c96a35] rounded-xl shadow-lg p-8 text-white">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <span className="w-2 h-8 bg-white rounded"></span>
            🚀 Pilot Program - Facebook Annonser
          </h2>
          
          <p className="text-lg mb-6 opacity-90">
            Ferdiglagde reklamebilder for å rekruttere testpiloter på Facebook og Instagram
          </p>

          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">
            {/* Square Post */}
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
              <h3 className="font-semibold mb-3 text-lg">Facebook Post (Kvadrat)</h3>
              <div className="border-4 border-white/30 rounded-lg overflow-hidden bg-gray-900 mb-3">
                <img 
                  src="/facebook-pilot-square.svg" 
                  alt="Facebook Pilot Square"
                  className="w-full h-auto"
                />
              </div>
              <p className="text-sm mb-3 opacity-80">1080 x 1080 px - Perfekt for feed posts</p>
              <button
                onClick={() => downloadSVG('facebook-pilot-square.svg')}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white text-[#E07B3E] rounded-lg hover:bg-gray-100 transition-colors font-semibold"
              >
                <Download className="w-5 h-5" />
                Last ned SVG
              </button>
            </div>

            {/* Premium Square */}
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur border-2 border-white/30">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-lg">Premium Design</h3>
                <span className="text-xs bg-white/20 px-2 py-1 rounded">⭐ NY</span>
              </div>
              <div className="border-4 border-white/30 rounded-lg overflow-hidden bg-gray-900 mb-3">
                <img 
                  src="/facebook-pilot-premium.svg" 
                  alt="Facebook Pilot Premium"
                  className="w-full h-auto"
                />
              </div>
              <p className="text-sm mb-3 opacity-80">1080 x 1080 px - Elegant & profesjonell</p>
              <button
                onClick={() => downloadSVG('facebook-pilot-premium.svg')}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white text-[#E07B3E] rounded-lg hover:bg-gray-100 transition-colors font-semibold"
              >
                <Download className="w-5 h-5" />
                Last ned SVG
              </button>
            </div>

            {/* Landscape Post */}
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
              <h3 className="font-semibold mb-3 text-lg">Facebook Link Preview</h3>
              <div className="border-4 border-white/30 rounded-lg overflow-hidden bg-gray-900 mb-3">
                <img 
                  src="/facebook-pilot-landscape.svg" 
                  alt="Facebook Pilot Landscape"
                  className="w-full h-auto"
                />
              </div>
              <p className="text-sm mb-3 opacity-80">1200 x 630 px - Optimal for delte lenker</p>
              <button
                onClick={() => downloadSVG('facebook-pilot-landscape.svg')}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white text-[#E07B3E] rounded-lg hover:bg-gray-100 transition-colors font-semibold"
              >
                <Download className="w-5 h-5" />
                Last ned SVG
              </button>
            </div>

            {/* Story Format */}
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
              <h3 className="font-semibold mb-3 text-lg">Instagram/Facebook Story</h3>
              <div className="border-4 border-white/30 rounded-lg overflow-hidden bg-gray-900 mb-3">
                <img 
                  src="/facebook-pilot-story.svg" 
                  alt="Facebook Pilot Story"
                  className="w-full h-auto"
                  style={{ maxHeight: '300px', objectFit: 'contain' }}
                />
              </div>
              <p className="text-sm mb-3 opacity-80">1080 x 1920 px - Story format</p>
              <button
                onClick={() => downloadSVG('facebook-pilot-story.svg')}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white text-[#E07B3E] rounded-lg hover:bg-gray-100 transition-colors font-semibold"
              >
                <Download className="w-5 h-5" />
                Last ned SVG
              </button>
            </div>
          </div>

          {/* Usage Guide */}
          <div className="mt-6 bg-white/10 rounded-lg p-6 backdrop-blur">
            <h4 className="font-semibold mb-3 text-lg">📱 Bruksområder:</h4>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="font-semibold mb-1">🟦 Kvadrat (1080x1080):</p>
                <ul className="space-y-1 opacity-90">
                  <li>• Facebook feed posts</li>
                  <li>• Instagram feed posts</li>
                  <li>• LinkedIn posts</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">📱 Landskap (1200x630):</p>
                <ul className="space-y-1 opacity-90">
                  <li>• Facebook delte lenker</li>
                  <li>• Twitter/X posts</li>
                  <li>• LinkedIn link preview</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">📲 Story (1080x1920):</p>
                <ul className="space-y-1 opacity-90">
                  <li>• Instagram Stories</li>
                  <li>• Facebook Stories</li>
                  <li>• Snapchat</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Quick conversion reminder */}
          <div className="mt-4 bg-[#17384E] rounded-lg p-4">
            <p className="text-sm">
              <strong>💡 Husk:</strong> Konverter SVG til PNG via 
              <a href="https://cloudconvert.com/svg-to-png" target="_blank" rel="noopener noreferrer" className="underline ml-1 font-semibold">
                CloudConvert
              </a> før opplasting til Facebook/Instagram for best kvalitet!
            </p>
          </div>

          {/* Facebook Post Text Templates */}
          <div className="mt-6 bg-white/10 rounded-lg p-6 backdrop-blur">
            <h4 className="font-semibold mb-3 text-lg flex items-center gap-2">
              📝 Ferdigskrevne Facebook-tekster
            </h4>
            <p className="text-sm opacity-90 mb-4">
              Vi har laget 6 ulike tekstversjoner du kan bruke sammen med bildene over!
            </p>
            <button
              onClick={() => downloadSVG('facebook-post-tekster.txt')}
              className="flex items-center gap-2 px-6 py-3 bg-white text-[#17384E] rounded-lg hover:bg-gray-100 transition-colors font-semibold"
            >
              <Download className="w-5 h-5" />
              Last ned Facebook-tekster (TXT-fil)
            </button>
            <p className="text-xs mt-3 opacity-75">
              Inkluderer: 6 ulike tekstversjoner, posting-tips, beste tidspunkt, hashtags og mer!
            </p>
          </div>
        </div>

        {/* Facebook About/Profile Text */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-[#17384E] mb-6 flex items-center gap-3">
            <span className="w-2 h-8 bg-[#E07B3E] rounded"></span>
            📘 Facebook "Om Oss" Profiltekster
          </h2>

          <p className="text-gray-600 mb-6">
            Ferdigskrevne tekster for Facebook-sidens "Om" seksjon. Velg den som passer best!
          </p>

          {/* Version 1 - Short */}
          <div className="mb-6 border border-gray-200 rounded-lg p-6 bg-gray-50">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-lg text-[#17384E]">Versjon 1: Kort & Konsis</h3>
                <p className="text-sm text-gray-500">155 tegn - Perfekt for Facebook</p>
              </div>
              <button
                onClick={async () => {
                  const text = "Norges smarteste håndverkerplattform. Vi kobler kunder med verifiserte fagfolk - raskt, enkelt og trygt.\\n\\n🔧 For håndverkere: Få flere oppdrag\\n🏠 For kunder: Finn riktig fagperson";
                  const success = await safeCopyToClipboard(text);
                  if (success) {
                    alert('✅ Tekst kopiert til utklippstavle! 📋');
                  } else {
                    alert('❌ Kunne ikke kopiere. Prøv å markere og kopiere manuelt.');
                  }
                }}
                className="px-4 py-2 bg-[#17384E] text-white rounded-lg hover:bg-[#1f4a63] transition-colors text-sm font-medium"
              >
                📋 Kopier
              </button>
            </div>
            <div className="bg-white border border-gray-300 rounded p-4 text-sm text-gray-700 leading-relaxed">
              Norges smarteste håndverkerplattform. Vi kobler kunder med verifiserte fagfolk - raskt, enkelt og trygt.<br/><br/>
              🔧 For håndverkere: Få flere oppdrag<br/>
              🏠 For kunder: Finn riktig fagperson
            </div>
          </div>

          {/* Version 2 - Medium (Recommended) */}
          <div className="mb-6 border-2 border-[#E07B3E] rounded-lg p-6 bg-orange-50">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-lg text-[#17384E] flex items-center gap-2">
                  Versjon 2: Medium - Balansert
                  <span className="text-xs bg-[#E07B3E] text-white px-2 py-1 rounded">⭐ ANBEFALT</span>
                </h3>
                <p className="text-sm text-gray-600">Perfekt balanse mellom info og lengde</p>
              </div>
              <button
                onClick={() => {
                  const text = `🔨 HÅNDTVERKEREN - Norges nye digitale markedsplass for håndverkstjenester

Vi gjør det enkelt for kunder å finne riktig fagperson, og for håndverkere å bygge sin virksomhet.

✅ FOR KUNDER:
• Legg ut jobben din gratis
• Motta tilbud fra verifiserte fagfolk
• Sammenlign priser og referanser
• Trygg betaling og garanti

✅ FOR HÅNDVERKERE:
• Motta kvalifiserte kundeforespørsler
• Profesjonell tilbudskalkulator
• Administrer kunder og jobber på ett sted
• Voks virksomheten din digitalt

🚀 Nå søker vi 50 testpiloter! Bli med og form fremtidens håndverkerplattform.

📍 Kontakt: håndtverkeren.no`;
                  safeCopyToClipboard(text);
                  alert('Tekst kopiert! 📋');
                }}
                className="px-4 py-2 bg-[#E07B3E] text-white rounded-lg hover:bg-[#c96a35] transition-colors text-sm font-medium"
              >
                📋 Kopier
              </button>
            </div>
            <div className="bg-white border border-gray-300 rounded p-4 text-sm text-gray-700 leading-relaxed whitespace-pre-line">
              {`🔨 HÅNDTVERKEREN - Norges nye digitale markedsplass for håndverkstjenester

Vi gjør det enkelt for kunder å finne riktig fagperson, og for håndverkere å bygge sin virksomhet.

✅ FOR KUNDER:
• Legg ut jobben din gratis
• Motta tilbud fra verifiserte fagfolk
• Sammenlign priser og referanser
• Trygg betaling og garanti

✅ FOR HÅNDVERKERE:
• Motta kvalifiserte kundeforespørsler
• Profesjonell tilbudskalkulator
• Administrer kunder og jobber på ett sted
• Voks virksomheten din digitalt

🚀 Nå søker vi 50 testpiloter! Bli med og form fremtidens håndverkerplattform.

📍 Kontakt: håndtverkeren.no`}
            </div>
          </div>

          {/* Version 3 - Casual */}
          <div className="mb-6 border border-gray-200 rounded-lg p-6 bg-gray-50">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-lg text-[#17384E]">Versjon 3: Casual & Vennlig</h3>
                <p className="text-sm text-gray-500">Mindre formell, mer personlig</p>
              </div>
              <button
                onClick={() => {
                  const text = `Hei! 👋

Vi er HÅNDTVERKEREN - en helt ny norsk plattform som gjør det enkelt å finne (og bli funnet som) håndverker.

🏠 Trenger du en snekker, elektriker, maler eller rørlegger?
Legg ut jobben gratis og få tilbud fra verifiserte fagfolk i ditt område.

🔧 Er du håndverker?
Få flere kunder, lag profesjonelle tilbud og administrer virksomheten din digitalt.

Vi er i oppstartsfasen og søker nå 50 testpiloter som vil være med å bygge Norges beste håndverkerplattform! 🚀

Bli med oss på reisen! ⬇️
👉 håndtverkeren.no`;
                  safeCopyToClipboard(text);
                  alert('Tekst kopiert! 📋');
                }}
                className="px-4 py-2 bg-[#17384E] text-white rounded-lg hover:bg-[#1f4a63] transition-colors text-sm font-medium"
              >
                📋 Kopier
              </button>
            </div>
            <div className="bg-white border border-gray-300 rounded p-4 text-sm text-gray-700 leading-relaxed whitespace-pre-line">
              {`Hei! 👋

Vi er HÅNDTVERKEREN - en helt ny norsk plattform som gjør det enkelt å finne (og bli funnet som) håndverker.

🏠 Trenger du en snekker, elektriker, maler eller rørlegger?
Legg ut jobben gratis og få tilbud fra verifiserte fagfolk i ditt område.

🔧 Er du håndverker?
Få flere kunder, lag profesjonelle tilbud og administrer virksomheten din digitalt.

Vi er i oppstartsfasen og søker nå 50 testpiloter som vil være med å bygge Norges beste håndverkerplattform! 🚀

Bli med oss på reisen! ⬇️
👉 håndtverkeren.no`}
            </div>
          </div>

          {/* Instagram Bio */}
          <div className="mb-6 border border-purple-300 rounded-lg p-6 bg-purple-50">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-lg text-[#17384E] flex items-center gap-2">
                  📱 Instagram Bio
                </h3>
                <p className="text-sm text-gray-600">Ultra-kort, passer 150-tegn grensen</p>
              </div>
              <button
                onClick={() => {
                  const text = `🔨 Norges nye håndverkerplattform
🏠 Kobler kunder med verifiserte fagfolk
🚀 Søker nå 50 testpiloter
👇 håndtverkeren.no`;
                  safeCopyToClipboard(text);
                  alert('Tekst kopiert! 📋');
                }}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium"
              >
                📋 Kopier
              </button>
            </div>
            <div className="bg-white border border-purple-300 rounded p-4 text-sm text-gray-700 leading-relaxed whitespace-pre-line">
              {`🔨 Norges nye håndverkerplattform
🏠 Kobler kunder med verifiserte fagfolk
🚀 Søker nå 50 testpiloter
👇 håndtverkeren.no`}
            </div>
          </div>

          {/* Download full text file */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="font-semibold text-[#17384E] mb-3">📥 Alle 7 versjoner + tips</h4>
            <p className="text-sm text-gray-700 mb-4">
              Last ned TXT-filen med alle tekstversjoner, inkludert lang detaljert versjon, storytelling-versjon, og profesjonelle tips!
            </p>
            <button
              onClick={() => downloadSVG('facebook-om-oss-tekster.txt')}
              className="flex items-center gap-2 px-6 py-3 bg-[#17384E] text-white rounded-lg hover:bg-[#1f4a63] transition-colors font-semibold"
            >
              <Download className="w-5 h-5" />
              Last ned alle "Om Oss" tekster (TXT-fil)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}