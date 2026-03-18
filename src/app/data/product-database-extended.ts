/**
 * MASSIV UTVIDELSE AV MATERIALDATABASE
 * 
 * Spesifikke grossister per kategori:
 * 
 * 🚰 RØRDELER:
 * - Ahlsell (primær grossist for rør og sanitær)
 * - Brødrene Dahl (VVS-spesialist)
 * - Optimera (rør og sanitær)
 * - Bergene Holm (VVS-avdeling)
 * 
 * ⚡ ELEKTRISK:
 * - Ahlsell (elektrisk avdeling)
 * - Elektroimportøren
 * - Rexel
 * - Selga
 * 
 * 🏗️ BYGGEVARER:
 * - Optimera
 * - Maxbo
 * - Byggmakker
 * - Bygg og Industripartner (BIP)
 * - XL-BYGG
 * 
 * 🎨 MALING:
 * - Jotun (via Optimera/Maxbo)
 * - Nordsjø (via Maxbo/Byggmakker)
 * - Beckers (via Optimera)
 * - Flügger (egne butikker)
 * 
 * 🔧 VERKTØY:
 * - Würth
 * - Berner
 * - Tools
 * - Ahlsell
 */

export const EXTENDED_MATERIALS = {
  // ==========================================
  // AHLSELL - RØRDELER OG SANITÆR
  // ==========================================
  ahlsell_ror: [
    // PEX rør - Uponor, Pipelife
    { id: "ah-r001", name: "Uponor PEX-rør 12x1.7mm rull 50m", supplier: "Ahlsell", category: "PEX Rør", unit: "rull", pricePerUnit: 985, coverage: 0 },
    { id: "ah-r002", name: "Uponor PEX-rør 15x1.9mm rull 50m", supplier: "Ahlsell", category: "PEX Rør", unit: "rull", pricePerUnit: 1285, coverage: 0 },
    { id: "ah-r003", name: "Uponor PEX-rør 18x2.0mm rull 25m", supplier: "Ahlsell", category: "PEX Rør", unit: "rull", pricePerUnit: 985, coverage: 0 },
    { id: "ah-r004", name: "Uponor PEX-rør 22x2.3mm rull 25m", supplier: "Ahlsell", category: "PEX Rør", unit: "rull", pricePerUnit: 1485, coverage: 0 },
    { id: "ah-r005", name: "Uponor PEX-rør 28x2.6mm 5m", supplier: "Ahlsell", category: "PEX Rør", unit: "m", pricePerUnit: 72, coverage: 1 },
    { id: "ah-r006", name: "Uponor Uni Pipe PLUS 16x2.0mm isolert", supplier: "Ahlsell", category: "PEX Rør", unit: "m", pricePerUnit: 58, coverage: 1 },
    { id: "ah-r007", name: "Uponor Uni Pipe PLUS 20x2.0mm isolert", supplier: "Ahlsell", category: "PEX Rør", unit: "m", pricePerUnit: 68, coverage: 1 },
    { id: "ah-r008", name: "Pipelife PEX-RØR 15x2.5mm", supplier: "Ahlsell", category: "PEX Rør", unit: "m", pricePerUnit: 28, coverage: 1 },
    { id: "ah-r009", name: "Pipelife PEX-RØR 20x2.8mm", supplier: "Ahlsell", category: "PEX Rør", unit: "m", pricePerUnit: 38, coverage: 1 },
    
    // Avløpsrør - Pipelife, Wavin
    { id: "ah-a001", name: "Pipelife Avløpsrør 32mm grå PP 4m", supplier: "Ahlsell", category: "Avløpsrør", unit: "stk", pricePerUnit: 125, coverage: 0 },
    { id: "ah-a002", name: "Pipelife Avløpsrør 40mm grå PP 4m", supplier: "Ahlsell", category: "Avløpsrør", unit: "stk", pricePerUnit: 145, coverage: 0 },
    { id: "ah-a003", name: "Pipelife Avløpsrør 50mm grå PP 4m", supplier: "Ahlsell", category: "Avløpsrør", unit: "stk", pricePerUnit: 165, coverage: 0 },
    { id: "ah-a004", name: "Pipelife Avløpsrør 75mm grå PP 4m", supplier: "Ahlsell", category: "Avløpsrør", unit: "stk", pricePerUnit: 245, coverage: 0 },
    { id: "ah-a005", name: "Pipelife Avløpsrør 110mm grå PP 4m", supplier: "Ahlsell", category: "Avløpsrør", unit: "stk", pricePerUnit: 365, coverage: 0 },
    { id: "ah-a006", name: "Wavin AS+ Avløpsrør 125mm 3m", supplier: "Ahlsell", category: "Avløpsrør", unit: "stk", pricePerUnit: 485, coverage: 0 },
    { id: "ah-a007", name: "Wavin AS+ Avløpsrør 160mm 3m", supplier: "Ahlsell", category: "Avløpsrør", unit: "stk", pricePerUnit: 685, coverage: 0 },
    { id: "ah-a008", name: "Pipelife Avløpsrør 50mm hvit 2m", supplier: "Ahlsell", category: "Avløpsrør", unit: "stk", pricePerUnit: 95, coverage: 0 },
    { id: "ah-a009", name: "Pipelife Avløpsrør 75mm hvit 2m", supplier: "Ahlsell", category: "Avløpsrør", unit: "stk", pricePerUnit: 145, coverage: 0 },
    
    // Koblinger og fittings
    { id: "ah-k001", name: "Uponor Q&E kobling 16mm", supplier: "Ahlsell", category: "Koblinger", unit: "stk", pricePerUnit: 38, coverage: 0 },
    { id: "ah-k002", name: "Uponor Q&E kobling 20mm", supplier: "Ahlsell", category: "Koblinger", unit: "stk", pricePerUnit: 48, coverage: 0 },
    { id: "ah-k003", name: "Uponor Q&E kobling 25mm", supplier: "Ahlsell", category: "Koblinger", unit: "stk", pricePerUnit: 65, coverage: 0 },
    { id: "ah-k004", name: "Uponor Q&E vinkel 90° 16mm", supplier: "Ahlsell", category: "Koblinger", unit: "stk", pricePerUnit: 42, coverage: 0 },
    { id: "ah-k005", name: "Uponor Q&E vinkel 90° 20mm", supplier: "Ahlsell", category: "Koblinger", unit: "stk", pricePerUnit: 55, coverage: 0 },
    { id: "ah-k006", name: "Uponor Q&E T-stykke 16mm", supplier: "Ahlsell", category: "Koblinger", unit: "stk", pricePerUnit: 52, coverage: 0 },
    { id: "ah-k007", name: "Uponor Q&E T-stykke 20mm", supplier: "Ahlsell", category: "Koblinger", unit: "stk", pricePerUnit: 68, coverage: 0 },
    { id: "ah-k008", name: "Uponor Q&E reduksjon 20-16mm", supplier: "Ahlsell", category: "Koblinger", unit: "stk", pricePerUnit: 45, coverage: 0 },
    { id: "ah-k009", name: "Pipelife PP Bend 90° 50mm", supplier: "Ahlsell", category: "Koblinger", unit: "stk", pricePerUnit: 32, coverage: 0 },
    { id: "ah-k010", name: "Pipelife PP Bend 90° 75mm", supplier: "Ahlsell", category: "Koblinger", unit: "stk", pricePerUnit: 48, coverage: 0 },
    { id: "ah-k011", name: "Pipelife PP Bend 90° 110mm", supplier: "Ahlsell", category: "Koblinger", unit: "stk", pricePerUnit: 78, coverage: 0 },
    { id: "ah-k012", name: "Pipelife PP Bend 45° 110mm", supplier: "Ahlsell", category: "Koblinger", unit: "stk", pricePerUnit: 68, coverage: 0 },
    { id: "ah-k013", name: "Pipelife PP T-stykke 50mm", supplier: "Ahlsell", category: "Koblinger", unit: "stk", pricePerUnit: 38, coverage: 0 },
    { id: "ah-k014", name: "Pipelife PP T-stykke 75mm", supplier: "Ahlsell", category: "Koblinger", unit: "stk", pricePerUnit: 55, coverage: 0 },
    { id: "ah-k015", name: "Pipelife PP T-stykke 110mm", supplier: "Ahlsell", category: "Koblinger", unit: "stk", pricePerUnit: 85, coverage: 0 },
    { id: "ah-k016", name: "Wavin Reduksjon 110-75mm", supplier: "Ahlsell", category: "Koblinger", unit: "stk", pricePerUnit: 52, coverage: 0 },
    { id: "ah-k017", name: "Wavin Reduksjon 75-50mm", supplier: "Ahlsell", category: "Koblinger", unit: "stk", pricePerUnit: 38, coverage: 0 },
    
    // Ventiler og kraner
    { id: "ah-v001", name: "Ahlsell Kuleventil 15mm messing", supplier: "Ahlsell", category: "Ventiler", unit: "stk", pricePerUnit: 125, coverage: 0 },
    { id: "ah-v002", name: "Ahlsell Kuleventil 22mm messing", supplier: "Ahlsell", category: "Ventiler", unit: "stk", pricePerUnit: 165, coverage: 0 },
    { id: "ah-v003", name: "Ahlsell Kuleventil 28mm messing", supplier: "Ahlsell", category: "Ventiler", unit: "stk", pricePerUnit: 215, coverage: 0 },
    { id: "ah-v004", name: "Ahlsell Vinkelventil 10mm krom", supplier: "Ahlsell", category: "Ventiler", unit: "stk", pricePerUnit: 95, coverage: 0 },
    { id: "ah-v005", name: "Ahlsell Vinkelventil 15mm krom", supplier: "Ahlsell", category: "Ventiler", unit: "stk", pricePerUnit: 115, coverage: 0 },
    { id: "ah-v006", name: "Ahlsell Stoppekran 1/2\" messing", supplier: "Ahlsell", category: "Ventiler", unit: "stk", pricePerUnit: 85, coverage: 0 },
    { id: "ah-v007", name: "Ahlsell Stoppekran 3/4\" messing", supplier: "Ahlsell", category: "Ventiler", unit: "stk", pricePerUnit: 105, coverage: 0 },
    { id: "ah-v008", name: "Danfoss Termostatventil RA-N 15 vinkel", supplier: "Ahlsell", category: "Ventiler", unit: "stk", pricePerUnit: 185, coverage: 0 },
    { id: "ah-v009", name: "Danfoss Termostatventil RA-N 15 rett", supplier: "Ahlsell", category: "Ventiler", unit: "stk", pricePerUnit: 185, coverage: 0 },
  ],

  // ==========================================
  // BRØDRENE DAHL - SANITÆR OG ARMATURER
  // ==========================================
  dahl_sanitar: [
    // Toalett - Ifö, Gustavsberg, Geberit
    { id: "bd-t001", name: "Ifö Sign 6860 toalett med soft close", supplier: "Brødrene Dahl", category: "Toalett", unit: "stk", pricePerUnit: 3450, coverage: 0 },
    { id: "bd-t002", name: "Ifö Spira 6240 Rimfree soft close", supplier: "Brødrene Dahl", category: "Toalett", unit: "stk", pricePerUnit: 4250, coverage: 0 },
    { id: "bd-t003", name: "Gustavsberg Estetic 8330 vegghengt", supplier: "Brødrene Dahl", category: "Toalett", unit: "stk", pricePerUnit: 3850, coverage: 0 },
    { id: "bd-t004", name: "Geberit AquaClean Mera Comfort", supplier: "Brødrene Dahl", category: "Toalett", unit: "stk", pricePerUnit: 24500, coverage: 0 },
    { id: "bd-t005", name: "Geberit Duofix ramme for veggtoalett", supplier: "Brødrene Dahl", category: "Toalett", unit: "stk", pricePerUnit: 2450, coverage: 0 },
    { id: "bd-t006", name: "Geberit Sigma20 trykkplate hvit/krom", supplier: "Brødrene Dahl", category: "Toalett", unit: "stk", pricePerUnit: 1285, coverage: 0 },
    { id: "bd-t007", name: "Geberit Sigma30 trykkplate børstet", supplier: "Brødrene Dahl", category: "Toalett", unit: "stk", pricePerUnit: 1985, coverage: 0 },
    { id: "bd-t008", name: "Ifö Spira Art 6275 svart matt", supplier: "Brødrene Dahl", category: "Toalett", unit: "stk", pricePerUnit: 6850, coverage: 0 },
    
    // Servant og servantskap
    { id: "bd-s001", name: "Ifö Cera 50cm servant hvit", supplier: "Brødrene Dahl", category: "Servant", unit: "stk", pricePerUnit: 985, coverage: 0 },
    { id: "bd-s002", name: "Ifö Cera 60cm servant hvit", supplier: "Brødrene Dahl", category: "Servant", unit: "stk", pricePerUnit: 1185, coverage: 0 },
    { id: "bd-s003", name: "Gustavsberg Nautic 5560 servant 60cm", supplier: "Brødrene Dahl", category: "Servant", unit: "stk", pricePerUnit: 1385, coverage: 0 },
    { id: "bd-s004", name: "Gustavsberg Artic servant på søyle", supplier: "Brødrene Dahl", category: "Servant", unit: "stk", pricePerUnit: 1850, coverage: 0 },
    { id: "bd-s005", name: "Duravit D-Code servant 60cm", supplier: "Brødrene Dahl", category: "Servant", unit: "stk", pricePerUnit: 1485, coverage: 0 },
    { id: "bd-s006", name: "Duravit ME by Starck servant 60cm", supplier: "Brødrene Dahl", category: "Servant", unit: "stk", pricePerUnit: 2850, coverage: 0 },
    { id: "bd-s007", name: "Villeroy & Boch Subway 3.0 servant 60cm", supplier: "Brødrene Dahl", category: "Servant", unit: "stk", pricePerUnit: 3250, coverage: 0 },
    { id: "bd-s008", name: "Ifö Sense servantskap 60cm hvit høyglans", supplier: "Brødrene Dahl", category: "Servantskap", unit: "stk", pricePerUnit: 3850, coverage: 0 },
    { id: "bd-s009", name: "Ifö Sense servantskap 80cm grå eik", supplier: "Brødrene Dahl", category: "Servantskap", unit: "stk", pricePerUnit: 5250, coverage: 0 },
    { id: "bd-s010", name: "Gustavsberg Graphic servantskap 100cm", supplier: "Brødrene Dahl", category: "Servantskap", unit: "stk", pricePerUnit: 7850, coverage: 0 },
    
    // Armaturer - Oras, Grohe, Hansgrohe
    { id: "bd-a001", name: "Oras Optima kjøkkenbatteri 2722F", supplier: "Brødrene Dahl", category: "Armatur", unit: "stk", pricePerUnit: 1650, coverage: 0 },
    { id: "bd-a002", name: "Oras Inspera kjøkkenbatteri 3063F med uttrekk", supplier: "Brødrene Dahl", category: "Armatur", unit: "stk", pricePerUnit: 2450, coverage: 0 },
    { id: "bd-a003", name: "Grohe Eurosmart kjøkkenbatteri", supplier: "Brødrene Dahl", category: "Armatur", unit: "stk", pricePerUnit: 1985, coverage: 0 },
    { id: "bd-a004", name: "Grohe Minta Touch kjøkkenbatteri", supplier: "Brødrene Dahl", category: "Armatur", unit: "stk", pricePerUnit: 4850, coverage: 0 },
    { id: "bd-a005", name: "Hansgrohe Talis S kjøkkenbatteri", supplier: "Brødrene Dahl", category: "Armatur", unit: "stk", pricePerUnit: 3450, coverage: 0 },
    { id: "bd-a006", name: "Oras Inspera servantbatteri 3010F", supplier: "Brødrene Dahl", category: "Armatur", unit: "stk", pricePerUnit: 1285, coverage: 0 },
    { id: "bd-a007", name: "Oras Inspera servantbatteri høy 3011F", supplier: "Brødrene Dahl", category: "Armatur", unit: "stk", pricePerUnit: 1685, coverage: 0 },
    { id: "bd-a008", name: "Grohe Eurosmart servantbatteri", supplier: "Brødrene Dahl", category: "Armatur", unit: "stk", pricePerUnit: 1185, coverage: 0 },
    { id: "bd-a009", name: "Hansgrohe Talis E servantbatteri 110", supplier: "Brødrene Dahl", category: "Armatur", unit: "stk", pricePerUnit: 1985, coverage: 0 },
    { id: "bd-a010", name: "Oras Optima dusj termostatbatteri 7193", supplier: "Brødrene Dahl", category: "Armatur", unit: "stk", pricePerUnit: 1850, coverage: 0 },
    { id: "bd-a011", name: "Grohe Grohtherm 1000 termostatbatteri", supplier: "Brødrene Dahl", category: "Armatur", unit: "stk", pricePerUnit: 2450, coverage: 0 },
    { id: "bd-a012", name: "Hansgrohe ShowerSelect termostat", supplier: "Brødrene Dahl", category: "Armatur", unit: "stk", pricePerUnit: 3850, coverage: 0 },
    
    // Dusj og badekar
    { id: "bd-d001", name: "Purus Design dusjplate 90x90cm", supplier: "Brødrene Dahl", category: "Dusj", unit: "stk", pricePerUnit: 2850, coverage: 0 },
    { id: "bd-d002", name: "Purus Design dusjplate 120x90cm", supplier: "Brødrene Dahl", category: "Dusj", unit: "stk", pricePerUnit: 3650, coverage: 0 },
    { id: "bd-d003", name: "Purus Slim dusjplate 140x90cm", supplier: "Brødrene Dahl", category: "Dusj", unit: "stk", pricePerUnit: 4250, coverage: 0 },
    { id: "bd-d004", name: "Ifö Solid dusjhjørne 90x90cm", supplier: "Brødrene Dahl", category: "Dusj", unit: "stk", pricePerUnit: 5850, coverage: 0 },
    { id: "bd-d005", name: "Ifö Solid Walk-In 100cm", supplier: "Brødrene Dahl", category: "Dusj", unit: "stk", pricePerUnit: 6850, coverage: 0 },
    { id: "bd-d006", name: "Gustavsberg Nautic badekar 170cm", supplier: "Brødrene Dahl", category: "Badekar", unit: "stk", pricePerUnit: 5850, coverage: 0 },
    { id: "bd-d007", name: "Duravit D-Code badekar 170x75cm", supplier: "Brødrene Dahl", category: "Badekar", unit: "stk", pricePerUnit: 6450, coverage: 0 },
    { id: "bd-d008", name: "Villeroy & Boch Subway frittstående", supplier: "Brødrene Dahl", category: "Badekar", unit: "stk", pricePerUnit: 15850, coverage: 0 },
    
    // Sluk - Purus, Unidrain
    { id: "bd-sl001", name: "Purus Design Line sluk 70cm", supplier: "Brødrene Dahl", category: "Sluk", unit: "stk", pricePerUnit: 1985, coverage: 0 },
    { id: "bd-sl002", name: "Purus Design Line sluk 100cm", supplier: "Brødrene Dahl", category: "Sluk", unit: "stk", pricePerUnit: 2650, coverage: 0 },
    { id: "bd-sl003", name: "Purus punktsluk komplett", supplier: "Brødrene Dahl", category: "Sluk", unit: "stk", pricePerUnit: 785, coverage: 0 },
    { id: "bd-sl004", name: "Unidrain HighLine sluk 70cm børstet stål", supplier: "Brødrene Dahl", category: "Sluk", unit: "stk", pricePerUnit: 3250, coverage: 0 },
    { id: "bd-sl005", name: "Unidrain HighLine sluk 90cm", supplier: "Brødrene Dahl", category: "Sluk", unit: "stk", pricePerUnit: 3850, coverage: 0 },
  ],

  // ==========================================
  // AHLSELL - ELEKTRISK
  // ==========================================
  ahlsell_el: [
    // Kabler - Onninen, Nexans
    { id: "ah-e001", name: "PFXP 3G1.5 kabel sort 100m", supplier: "Ahlsell", category: "Kabel", unit: "rull", pricePerUnit: 1850, coverage: 0 },
    { id: "ah-e002", name: "PFXP 3G2.5 kabel sort 100m", supplier: "Ahlsell", category: "Kabel", unit: "rull", pricePerUnit: 2850, coverage: 0 },
    { id: "ah-e003", name: "PFXP 5G2.5 kabel sort 100m", supplier: "Ahlsell", category: "Kabel", unit: "rull", pricePerUnit: 4250, coverage: 0 },
    { id: "ah-e004", name: "PFXP 5G4 kabel sort 100m", supplier: "Ahlsell", category: "Kabel", unit: "rull", pricePerUnit: 6850, coverage: 0 },
    { id: "ah-e005", name: "XZ1 4mm² svart 100m", supplier: "Ahlsell", category: "Kabel", unit: "rull", pricePerUnit: 1450, coverage: 0 },
    { id: "ah-e006", name: "XZ1 6mm² svart 100m", supplier: "Ahlsell", category: "Kabel", unit: "rull", pricePerUnit: 2150, coverage: 0 },
    { id: "ah-e007", name: "XZ1 10mm² svart 100m", supplier: "Ahlsell", category: "Kabel", unit: "rull", pricePerUnit: 3850, coverage: 0 },
    { id: "ah-e008", name: "Jordelektrode CU 16mm² grønn/gul", supplier: "Ahlsell", category: "Kabel", unit: "m", pricePerUnit: 18, coverage: 1 },
    
    // Brytere og stikkontakter - Schneider, Elko
    { id: "ah-e101", name: "Elko Plus bryter 1-pol hvit", supplier: "Ahlsell", category: "Bryter", unit: "stk", pricePerUnit: 38, coverage: 0 },
    { id: "ah-e102", name: "Elko Plus bryter 2-pol hvit", supplier: "Ahlsell", category: "Bryter", unit: "stk", pricePerUnit: 52, coverage: 0 },
    { id: "ah-e103", name: "Elko Plus stikkontakt jord hvit", supplier: "Ahlsell", category: "Stikkontakt", unit: "stk", pricePerUnit: 45, coverage: 0 },
    { id: "ah-e104", name: "Elko Plus stikkontakt dobbel hvit", supplier: "Ahlsell", category: "Stikkontakt", unit: "stk", pricePerUnit: 68, coverage: 0 },
    { id: "ah-e105", name: "Schneider Exxact bryter 1-pol hvit", supplier: "Ahlsell", category: "Bryter", unit: "stk", pricePerUnit: 42, coverage: 0 },
    { id: "ah-e106", name: "Schneider Exxact USB-lader dobbel", supplier: "Ahlsell", category: "Stikkontakt", unit: "stk", pricePerUnit: 285, coverage: 0 },
    { id: "ah-e107", name: "Elko Trend ramme 1-rom hvit", supplier: "Ahlsell", category: "Ramme", unit: "stk", pricePerUnit: 18, coverage: 0 },
    { id: "ah-e108", name: "Elko Trend ramme 2-rom hvit", supplier: "Ahlsell", category: "Ramme", unit: "stk", pricePerUnit: 28, coverage: 0 },
    
    // Sikringer og tavleutstyr - ABB, Schneider
    { id: "ah-e201", name: "ABB S201 automat 10A C-kar", supplier: "Ahlsell", category: "Sikring", unit: "stk", pricePerUnit: 85, coverage: 0 },
    { id: "ah-e202", name: "ABB S201 automat 16A C-kar", supplier: "Ahlsell", category: "Sikring", unit: "stk", pricePerUnit: 85, coverage: 0 },
    { id: "ah-e203", name: "ABB S201 automat 20A C-kar", supplier: "Ahlsell", category: "Sikring", unit: "stk", pricePerUnit: 85, coverage: 0 },
    { id: "ah-e204", name: "ABB S203 automat 16A 3-pol C-kar", supplier: "Ahlsell", category: "Sikring", unit: "stk", pricePerUnit: 285, coverage: 0 },
    { id: "ah-e205", name: "ABB F204 jordfeilbryter 40A 30mA", supplier: "Ahlsell", category: "Jordfeil", unit: "stk", pricePerUnit: 685, coverage: 0 },
    { id: "ah-e206", name: "ABB F202 jordfeilbryter 25A 30mA", supplier: "Ahlsell", category: "Jordfeil", unit: "stk", pricePerUnit: 485, coverage: 0 },
    { id: "ah-e207", name: "Schneider Electric tavleskap 2-rads", supplier: "Ahlsell", category: "Tavle", unit: "stk", pricePerUnit: 485, coverage: 0 },
    { id: "ah-e208", name: "Schneider Electric tavleskap 3-rads", supplier: "Ahlsell", category: "Tavle", unit: "stk", pricePerUnit: 685, coverage: 0 },
    
    // Lyskilder - Philips, Osram
    { id: "ah-e301", name: "Philips LED GU10 5W dimbar", supplier: "Ahlsell", category: "Lyskilde", unit: "stk", pricePerUnit: 68, coverage: 0 },
    { id: "ah-e302", name: "Philips LED E27 9W dimbar", supplier: "Ahlsell", category: "Lyskilde", unit: "stk", pricePerUnit: 85, coverage: 0 },
    { id: "ah-e303", name: "Osram LED E14 6W krone", supplier: "Ahlsell", category: "Lyskilde", unit: "stk", pricePerUnit: 52, coverage: 0 },
    { id: "ah-e304", name: "Philips Hue White & Color E27", supplier: "Ahlsell", category: "Lyskilde", unit: "stk", pricePerUnit: 485, coverage: 0 },
  ],

  // ==========================================
  // OPTIMERA - BYGGEVARER
  // ==========================================
  optimera_bygg: [
    // Isolasjon - Glava, Rockwool, Jackon
    { id: "op-i001", name: "Glava 35 600mm isolasjon 5.76m²", supplier: "Optimera", category: "Isolasjon", unit: "pk", pricePerUnit: 485, coverage: 5.76 },
    { id: "op-i002", name: "Glava 35 150mm isolasjon 3.6m²", supplier: "Optimera", category: "Isolasjon", unit: "pk", pricePerUnit: 285, coverage: 3.6 },
    { id: "op-i003", name: "Rockwool Flexi 50mm 7.2m²", supplier: "Optimera", category: "Isolasjon", unit: "pk", pricePerUnit: 385, coverage: 7.2 },
    { id: "op-i004", name: "Rockwool Flexi 100mm 5.76m²", supplier: "Optimera", category: "Isolasjon", unit: "pk", pricePerUnit: 585, coverage: 5.76 },
    { id: "op-i005", name: "Jackon EPS S80 100mm 3m²", supplier: "Optimera", category: "Isolasjon", unit: "pk", pricePerUnit: 285, coverage: 3 },
    { id: "op-i006", name: "Jackon XPS 50mm 3.25m²", supplier: "Optimera", category: "Isolasjon", unit: "pk", pricePerUnit: 485, coverage: 3.25 },
    
    // Gips - Gyproc, Norgips
    { id: "op-g001", name: "Gyproc Normal 13mm 240x120cm", supplier: "Optimera", category: "Gips", unit: "stk", pricePerUnit: 145, coverage: 2.88 },
    { id: "op-g002", name: "Gyproc Fukt 13mm 240x120cm", supplier: "Optimera", category: "Gips", unit: "stk", pricePerUnit: 185, coverage: 2.88 },
    { id: "op-g003", name: "Gyproc Brann 15mm 240x120cm", supplier: "Optimera", category: "Gips", unit: "stk", pricePerUnit: 225, coverage: 2.88 },
    { id: "op-g004", name: "Norgips Gipsskruver 3.5x25mm 1000stk", supplier: "Optimera", category: "Festemateriell", unit: "pk", pricePerUnit: 85, coverage: 0 },
    { id: "op-g005", name: "Gyproc Fugemasse 10kg", supplier: "Optimera", category: "Gips", unit: "spann", pricePerUnit: 185, coverage: 0 },
    { id: "op-g006", name: "Gyproc Sparkel Lett 5L", supplier: "Optimera", category: "Gips", unit: "bøtte", pricePerUnit: 225, coverage: 0 },
    
    // Trelast - Moelven
    { id: "op-t001", name: "Stenderverk 48x98mm 3.6m C24", supplier: "Optimera", category: "Trelast", unit: "stk", pricePerUnit: 125, coverage: 0 },
    { id: "op-t002", name: "Stenderverk 48x98mm 4.2m C24", supplier: "Optimera", category: "Trelast", unit: "stk", pricePerUnit: 145, coverage: 0 },
    { id: "op-t003", name: "Bjelke 48x148mm 4.2m C24", supplier: "Optimera", category: "Trelast", unit: "stk", pricePerUnit: 245, coverage: 0 },
    { id: "op-t004", name: "Bjelke 48x198mm 4.2m C24", supplier: "Optimera", category: "Trelast", unit: "stk", pricePerUnit: 325, coverage: 0 },
    { id: "op-t005", name: "Bjelke 48x223mm 4.2m C24", supplier: "Optimera", category: "Trelast", unit: "stk", pricePerUnit: 385, coverage: 0 },
    { id: "op-t006", name: "Bunnsvill 48x98mm imp 4.2m", supplier: "Optimera", category: "Trelast", unit: "stk", pricePerUnit: 165, coverage: 0 },
    { id: "op-t007", name: "Lekter 36x48mm 3.6m", supplier: "Optimera", category: "Trelast", unit: "stk", pricePerUnit: 85, coverage: 0 },
    { id: "op-t008", name: "Panel 15x120mm furu 3.0m", supplier: "Optimera", category: "Panel", unit: "stk", pricePerUnit: 135, coverage: 0 },
    
    // Plater
    { id: "op-p001", name: "Kryssfiner 9mm 244x122cm", supplier: "Optimera", category: "Plater", unit: "stk", pricePerUnit: 385, coverage: 2.98 },
    { id: "op-p002", name: "Kryssfiner 12mm 244x122cm", supplier: "Optimera", category: "Plater", unit: "stk", pricePerUnit: 485, coverage: 2.98 },
    { id: "op-p003", name: "OSB3 12mm 244x122cm", supplier: "Optimera", category: "Plater", unit: "stk", pricePerUnit: 325, coverage: 2.98 },
    { id: "op-p004", name: "OSB3 15mm 244x122cm", supplier: "Optimera", category: "Plater", unit: "stk", pricePerUnit: 385, coverage: 2.98 },
    { id: "op-p005", name: "Sponplate P5 22mm 244x59cm", supplier: "Optimera", category: "Plater", unit: "stk", pricePerUnit: 285, coverage: 1.44 },
  ],

  // ==========================================
  // MAXBO - MALING OG OVERFLATER
  // ==========================================
  maxbo_maling: [
    // Jotun maling
    { id: "mx-m001", name: "Jotun Lady Pure Color 10L hvit", supplier: "Maxbo", category: "Maling", unit: "bøtte", pricePerUnit: 985, coverage: 100 },
    { id: "mx-m002", name: "Jotun Lady Pure Color 3L hvit", supplier: "Maxbo", category: "Maling", unit: "bøtte", pricePerUnit: 385, coverage: 30 },
    { id: "mx-m003", name: "Jotun Lady Supreme Finish 10L", supplier: "Maxbo", category: "Maling", unit: "bøtte", pricePerUnit: 1285, coverage: 100 },
    { id: "mx-m004", name: "Jotun Demidekk Ultimate 10L hvit", supplier: "Maxbo", category: "Maling", unit: "bøtte", pricePerUnit: 1685, coverage: 100 },
    { id: "mx-m005", name: "Jotun Butinor Interiør 10L hvit", supplier: "Maxbo", category: "Maling", unit: "bøtte", pricePerUnit: 785, coverage: 100 },
    
    // Nordsjø maling
    { id: "mx-m101", name: "Nordsjø Perfecta 10L hvit", supplier: "Maxbo", category: "Maling", unit: "bøtte", pricePerUnit: 985, coverage: 100 },
    { id: "mx-m102", name: "Nordsjø Optimal White 10L", supplier: "Maxbo", category: "Maling", unit: "bøtte", pricePerUnit: 1185, coverage: 100 },
    { id: "mx-m103", name: "Nordsjø Interiør Supermatt 3L", supplier: "Maxbo", category: "Maling", unit: "bøtte", pricePerUnit: 485, coverage: 30 },
    { id: "mx-m104", name: "Nordsjø Trebitt 10L hvit", supplier: "Maxbo", category: "Trebehandling", unit: "bøtte", pricePerUnit: 1485, coverage: 80 },
    { id: "mx-m105", name: "Nordsjø Terrassebeis 3L grå", supplier: "Maxbo", category: "Trebehandling", unit: "bøtte", pricePerUnit: 685, coverage: 27 },
    
    // Tilbehør
    { id: "mx-m201", name: "Anza Elite Platinum malerrulle 25cm", supplier: "Maxbo", category: "Verktøy", unit: "stk", pricePerUnit: 185, coverage: 0 },
    { id: "mx-m202", name: "Anza pensel flat 50mm", supplier: "Maxbo", category: "Verktøy", unit: "stk", pricePerUnit: 125, coverage: 0 },
    { id: "mx-m203", name: "Tesa Precision malerteip 50mm", supplier: "Maxbo", category: "Tilbehør", unit: "rull", pricePerUnit: 85, coverage: 0 },
    { id: "mx-m204", name: "Plastfolie 4x5m", supplier: "Maxbo", category: "Tilbehør", unit: "stk", pricePerUnit: 45, coverage: 20 },
  ],

  // ==========================================
  // BYGGMAKKER - FLISER OG GULV  
  // ==========================================
  byggmakker_gulv: [
    // Fliser
    { id: "bm-f001", name: "Kerama Marazzi gulvflis 60x60cm grå", supplier: "Byggmakker", category: "Fliser", unit: "m²", pricePerUnit: 385, coverage: 1 },
    { id: "bm-f002", name: "Kerama Marazzi gulvflis 30x60cm beige", supplier: "Byggmakker", category: "Fliser", unit: "m²", pricePerUnit: 425, coverage: 1 },
    { id: "bm-f003", name: "Marazzi veggflis 30x60cm hvit", supplier: "Byggmakker", category: "Fliser", unit: "m²", pricePerUnit: 385, coverage: 1 },
    { id: "bm-f004", name: "Porcelanosa gulvflis 80x80cm", supplier: "Byggmakker", category: "Fliser", unit: "m²", pricePerUnit: 785, coverage: 1 },
    
    // Parkett - Tarkett, Pergo
    { id: "bm-p001", name: "Tarkett Heritage eik 3-stav 2.045m²", supplier: "Byggmakker", category: "Parkett", unit: "pk", pricePerUnit: 785, coverage: 2.045 },
    { id: "bm-p002", name: "Pergo Living Expression eik 2.05m²", supplier: "Byggmakker", category: "Parkett", unit: "pk", pricePerUnit: 685, coverage: 2.05 },
    { id: "bm-p003", name: "Pergo Sensation eik 1.835m²", supplier: "Byggmakker", category: "Parkett", unit: "pk", pricePerUnit: 985, coverage: 1.835 },
    { id: "bm-p004", name: "Kährs Original Ask 2.18m²", supplier: "Byggmakker", category: "Parkett", unit: "pk", pricePerUnit: 1285, coverage: 2.18 },
    
    // Laminat - Quick-Step, Pergo
    { id: "bm-l001", name: "Quick-Step Impressive eik 1.835m²", supplier: "Byggmakker", category: "Laminat", unit: "pk", pricePerUnit: 485, coverage: 1.835 },
    { id: "bm-l002", name: "Pergo Domestic Extra eik 2.05m²", supplier: "Byggmakker", category: "Laminat", unit: "pk", pricePerUnit: 385, coverage: 2.05 },
    
    // Tilbehør gulv
    { id: "bm-g001", name: "Underlagsmatte 2mm 15m²", supplier: "Byggmakker", category: "Underlag", unit: "rull", pricePerUnit: 385, coverage: 15 },
    { id: "bm-g002", name: "Gulvlist MDF hvit 12x42mm 2.4m", supplier: "Byggmakker", category: "List", unit: "stk", pricePerUnit: 45, coverage: 0 },
    { id: "bm-g003", name: "Overgangslist aluminium", supplier: "Byggmakker", category: "List", unit: "stk", pricePerUnit: 125, coverage: 0 },
  ],

  // ==========================================
  // WÜRTH - FESTEMATERIELL OG KJEMI
  // ==========================================
  wurth_feste: [
    // Skruer
    { id: "wu-s001", name: "Würth gipsskrue 3.5x25mm 1000stk", supplier: "Würth", category: "Skruer", unit: "pk", pricePerUnit: 125, coverage: 0 },
    { id: "wu-s002", name: "Würth gipsskrue 3.5x35mm 1000stk", supplier: "Würth", category: "Skruer", unit: "pk", pricePerUnit: 145, coverage: 0 },
    { id: "wu-s003", name: "Würth tresnegle 4x40mm 200stk", supplier: "Würth", category: "Skruer", unit: "pk", pricePerUnit: 85, coverage: 0 },
    { id: "wu-s004", name: "Würth tresnegle 5x50mm 200stk", supplier: "Würth", category: "Skruer", unit: "pk", pricePerUnit: 125, coverage: 0 },
    { id: "wu-s005", name: "Würth konstruksjonsskrue 8x100mm 100stk", supplier: "Würth", category: "Skruer", unit: "pk", pricePerUnit: 285, coverage: 0 },
    { id: "wu-s006", name: "Würth ASSY+ tresnegle 4x60mm 500stk", supplier: "Würth", category: "Skruer", unit: "pk", pricePerUnit: 385, coverage: 0 },
    
    // Plugg og bolter
    { id: "wu-p001", name: "Würth universalplugger 8mm 100stk", supplier: "Würth", category: "Plugg", unit: "pk", pricePerUnit: 85, coverage: 0 },
    { id: "wu-p002", name: "Würth universalplugger 10mm 50stk", supplier: "Würth", category: "Plugg", unit: "pk", pricePerUnit: 75, coverage: 0 },
    { id: "wu-p003", name: "Würth ankerbolt M10x80mm", supplier: "Würth", category: "Bolter", unit: "stk", pricePerUnit: 28, coverage: 0 },
    { id: "wu-p004", name: "Würth kjemisk anker 300ml", supplier: "Würth", category: "Kjemi", unit: "patron", pricePerUnit: 185, coverage: 0 },
    
    // Lim og tetting
    { id: "wu-l001", name: "Würth montagelim Super Plus 310ml", supplier: "Würth", category: "Lim", unit: "patron", pricePerUnit: 125, coverage: 0 },
    { id: "wu-l002", name: "Würth parketlim 15kg", supplier: "Würth", category: "Lim", unit: "bøtte", pricePerUnit: 685, coverage: 0 },
    { id: "wu-l003", name: "Würth Silikon Sanitær 310ml", supplier: "Würth", category: "Tetting", unit: "patron", pricePerUnit: 85, coverage: 0 },
    { id: "wu-l004", name: "Würth Akryl malerbar 310ml", supplier: "Würth", category: "Tetting", unit: "patron", pricePerUnit: 68, coverage: 0 },
    { id: "wu-l005", name: "Würth PU-skum 750ml", supplier: "Würth", category: "Tetting", unit: "boks", pricePerUnit: 95, coverage: 0 },
  ],
};

/**
 * Funksjon for å konvertere utvidede materialer til standard format
 */
export function getAllExtendedMaterials() {
  const allMaterials: any[] = [];
  
  Object.entries(EXTENDED_MATERIALS).forEach(([category, items]) => {
    items.forEach(item => {
      allMaterials.push(item);
    });
  });
  
  return allMaterials;
}

/**
 * Søkefunksjon for utvidede materialer
 */
export function searchExtendedMaterials(query: string, supplier?: string) {
  const allMaterials = getAllExtendedMaterials();
  const lowerQuery = query.toLowerCase();
  
  return allMaterials.filter(material => {
    const matchesQuery = 
      material.name.toLowerCase().includes(lowerQuery) ||
      material.category.toLowerCase().includes(lowerQuery);
    
    const matchesSupplier = supplier 
      ? material.supplier.toLowerCase() === supplier.toLowerCase()
      : true;
    
    return matchesQuery && matchesSupplier;
  });
}

/**
 * Hent materialer per grossist
 */
export function getMaterialsBySupplier(supplier: string) {
  const allMaterials = getAllExtendedMaterials();
  return allMaterials.filter(m => 
    m.supplier.toLowerCase() === supplier.toLowerCase()
  );
}

/**
 * Statistikk over databasen
 */
export function getExtendedDatabaseStats() {
  const allMaterials = getAllExtendedMaterials();
  const suppliers = new Set(allMaterials.map(m => m.supplier));
  const categories = new Set(allMaterials.map(m => m.category));
  
  return {
    totalProducts: allMaterials.length,
    totalSuppliers: suppliers.size,
    totalCategories: categories.size,
    suppliers: Array.from(suppliers),
    categories: Array.from(categories),
  };
}
