import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { Header } from "../components/Header";
import { Star, MapPin, Calendar, Shield, Check, MessageSquare, Phone, Info } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { projectId, publicAnonKey } from "/utils/supabase/info";

export function JobDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [job, setJob] = useState<any>(null);
  const [offers, setOffers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOffer, setSelectedOffer] = useState<string | null>(null);
  const [showEscrowModal, setShowEscrowModal] = useState(false);

  useEffect(() => {
    loadJobAndOffers();
  }, [id]);

  const loadJobAndOffers = async () => {
    try {
      // Fetch job details
      const jobResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-8d200dba/requests/${id}`,
        {
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
          },
        }
      );

      if (jobResponse.ok) {
        const jobData = await jobResponse.json();
        setJob(jobData.request);
      }

      // Fetch offers for this job
      const offersResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-8d200dba/jobs/${id}/offers`,
        {
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
          },
        }
      );

      if (offersResponse.ok) {
        const offersData = await offersResponse.json();
        // For each offer, fetch supplier profile
        const offersWithSuppliers = await Promise.all(
          (offersData.offers || []).map(async (offer: any) => {
            try {
              const supplierResponse = await fetch(
                `https://${projectId}.supabase.co/functions/v1/make-server-8d200dba/suppliers/${offer.supplierId}`,
                {
                  headers: {
                    Authorization: `Bearer ${publicAnonKey}`,
                  },
                }
              );

              if (supplierResponse.ok) {
                const supplierData = await supplierResponse.json();
                return {
                  ...offer,
                  supplier: supplierData.supplier,
                };
              }
              return offer;
            } catch (error) {
              console.error(`Failed to load supplier for offer ${offer.id}:`, error);
              return offer;
            }
          })
        );

        setOffers(offersWithSuppliers);
      }
    } catch (error) {
      console.error("Error loading job and offers:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptOffer = (offerId: string) => {
    setSelectedOffer(offerId);
    setShowEscrowModal(true);
  };

  const handlePayWithEscrow = () => {
    const offer = offers.find(o => o.id === selectedOffer);
    if (offer) {
      const params = new URLSearchParams({
        jobId: id || "",
        amount: offer.price.toString(),
        supplier: offer.supplier?.name || offer.supplier?.company || "Leverandør",
        depositPercent: (offer.depositPercentage || 50).toString(),
        paymentType: offer.paymentOption || "postpaid",
      });
      navigate(`/sperret-konto?${params.toString()}`);
    }
  };

  const handlePayDirectly = () => {
    setShowEscrowModal(false);
    alert("Du kan avtale betalingsdetaljer direkte med fagpersonen via chat eller telefon.");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC]">
        <Header variant="simple" title="Tilbud på jobb" onBack={() => navigate(-1)} />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="text-center py-12">
            <div className="w-12 h-12 border-4 border-[#E07B3E] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="mt-4 text-[#6B7280]">Laster tilbud...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-[#F8FAFC]">
        <Header variant="simple" title="Tilbud på jobb" onBack={() => navigate(-1)} />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="text-center py-12">
            <p className="text-[#6B7280]">Kunne ikke laste jobbdetaljer</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header variant="simple" title="Tilbud på jobb" onBack={() => navigate(-1)} />

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Job Info */}
        <div className="bg-white rounded-lg border border-[#E5E7EB] p-6 mb-6">
          <h1 className="text-2xl font-bold text-[#111827] mb-3">{job.title}</h1>
          <div className="flex flex-wrap gap-4 text-sm text-[#6B7280]">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>{job.location || "Ikke oppgitt"}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>Opprettet: {new Date(job.createdAt).toLocaleDateString('nb-NO')}</span>
            </div>
          </div>
          <p className="mt-4 text-[15px] text-[#111827]">
            {job.description}
          </p>
        </div>

        {/* Offers Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-[#111827]">
            {offers.length} tilbud mottatt
          </h2>
          <div className="text-sm text-[#6B7280]">
            Sortert etter pris
          </div>
        </div>

        {/* Offers List */}
        {offers.length === 0 ? (
          <div className="bg-white rounded-lg p-12 text-center">
            <MessageSquare className="w-12 h-12 text-[#E07B3E] mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-[#111827] mb-2">Ingen tilbud ennå</h3>
            <p className="text-[#6B7280]">Leverandører vil sende tilbud snart</p>
          </div>
        ) : (
          <div className="space-y-4">
            {offers.map((offer) => (
            <div
              key={offer.id}
              className="bg-white rounded-lg border border-[#E5E7EB] p-6"
            >
              {/* Supplier Info */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-[#17384E] flex items-center justify-center text-white text-2xl font-bold">
                  {(offer.supplier?.name || offer.supplier?.company || "L")[0].toUpperCase()}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-[#111827]">
                      {offer.supplier?.name || offer.supplier?.company || "Leverandør"}
                    </h3>
                    {offer.supplier?.verified && (
                      <div className="flex items-center gap-1 bg-[#17384E] text-white text-xs px-2 py-0.5 rounded">
                        <Shield className="w-3 h-3" />
                        <span>Verifisert</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{offer.supplier?.rating || 0}</span>
                    </div>
                    <span className="text-[#6B7280]">({offer.supplier?.reviewCount || 0} anmeldelser)</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-[#17384E]">
                    {offer.price.toLocaleString('nb-NO')} kr
                  </div>
                  <div className="text-xs text-[#6B7280]">Inkl. mva</div>
                </div>
              </div>

              {/* Offer Details */}
              <div className="mb-4">
                <p className="text-[14px] text-[#111827] mb-3">{offer.description || "Ingen beskrivelse"}</p>
                <div className="flex flex-wrap gap-4 text-[13px] mb-3">
                  {offer.duration && (
                    <div className="flex items-center gap-2 text-[#6B7280]">
                      <Calendar className="w-4 h-4" />
                      <span>{offer.duration}</span>
                    </div>
                  )}
                  {offer.warranty && (
                    <div className="flex items-center gap-2 text-[#6B7280]">
                      <Shield className="w-4 h-4" />
                      <span>{offer.warranty}</span>
                    </div>
                  )}
                </div>
                
                {/* Materials List */}
                {offer.materials && offer.materials.length > 0 && (
                  <div className="bg-[#F9FAFB] rounded-lg p-3 mb-3">
                    <p className="text-[13px] font-semibold text-[#111827] mb-2">Materialer inkludert:</p>
                    <ul className="space-y-1">
                      {offer.materials.map((material: any, index: number) => (
                        <li key={index} className="text-[12px] text-[#6B7280] flex items-center justify-between">
                          <span>{material.name} ({material.quantity} {material.unit})</span>
                          <span className="font-medium">{(material.total || 0).toLocaleString('nb-NO')} kr</span>
                        </li>
                      ))}
                    </ul>
                    {offer.laborCost && (
                      <div className="border-t border-[#E5E7EB] mt-2 pt-2 flex items-center justify-between text-[12px]">
                        <span className="text-[#6B7280]">Arbeidskostnad:</span>
                        <span className="font-medium text-[#111827]">{offer.laborCost.toLocaleString('nb-NO')} kr</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Payment Terms */}
                <div className="bg-[#F3F4F6] rounded-lg p-3">
                  <div className="flex items-start gap-2">
                    <Info className="w-4 h-4 text-[#17384E] flex-shrink-0 mt-0.5" />
                    <div className="text-[13px]">
                      {offer.paymentOption === "upfront" ? (
                        <span className="text-[#111827]">
                          <strong>Forskuddsbetaling:</strong> {offer.depositPercentage || 50}% ({(offer.price * (offer.depositPercentage || 50) / 100).toLocaleString('nb-NO')} kr) 
                          betales til sperret konto før oppstart
                          {(offer.depositPercentage || 50) < 100 && (
                            <span>, resterende {100 - (offer.depositPercentage || 50)}% ({(offer.price * (100 - (offer.depositPercentage || 50)) / 100).toLocaleString('nb-NO')} kr) ved ferdigstillelse</span>
                          )}
                        </span>
                      ) : (
                        <span className="text-[#111827]">
                          <strong>Etterskuddsbetaling:</strong> Betaling til sperret konto ved ferdigstillelse
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => handleAcceptOffer(offer.id)}
                  className="flex-1 h-11 bg-[#E07B3E] text-white rounded-lg font-semibold hover:bg-[#d16f35] transition-colors flex items-center justify-center gap-2"
                >
                  <Check className="w-5 h-5" />
                  Godta tilbud
                </button>
                <button className="h-11 px-4 border-2 border-[#E5E7EB] text-[#111827] rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                  <MessageSquare className="w-5 h-5" />
                </button>
                <button className="h-11 px-4 border-2 border-[#E5E7EB] text-[#111827] rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                  <Phone className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
        )}
      </div>

      {/* Escrow Payment Modal */}
      {showEscrowModal && selectedOffer && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowEscrowModal(false)}>
          <div className="bg-white rounded-lg p-6 max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-bold text-[#111827] mb-4">Velg betalingsmåte</h2>
            
            <p className="text-[14px] text-[#6B7280] mb-6">
              Du har godtatt tilbudet fra {offers.find(o => o.id === selectedOffer)?.supplier?.name || offers.find(o => o.id === selectedOffer)?.supplier?.company || "leverandøren"} 
              på {offers.find(o => o.id === selectedOffer)?.price.toLocaleString('nb-NO')} kr.
            </p>

            {/* Escrow Option */}
            <div className="border-2 border-[#17384E] rounded-lg p-5 mb-4 bg-[#17384E]/5">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 bg-[#17384E] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#111827] mb-1">Betal til sperret konto (Anbefalt)</h3>
                  <p className="text-[13px] text-[#6B7280]">
                    Pengene holdes sikkert til du godkjenner arbeidet. Gir trygghet for både deg og fagpersonen.
                  </p>
                </div>
              </div>
              <ul className="space-y-2 mb-4">
                <li className="flex items-start gap-2 text-[13px]">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-[#6B7280]">Pengene utbetales kun når du godkjenner</span>
                </li>
                <li className="flex items-start gap-2 text-[13px]">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-[#6B7280]">Fagpersonen vet at betalingen er sikret</span>
                </li>
                <li className="flex items-start gap-2 text-[13px]">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-[#6B7280]">Tvisteløsning inkludert hvis nødvendig</span>
                </li>
              </ul>
              <button
                onClick={handlePayWithEscrow}
                className="w-full h-12 bg-[#17384E] text-white rounded-lg font-semibold hover:bg-[#1a4459] transition-colors"
              >
                Betal til sperret konto
              </button>
            </div>

            {/* Direct Payment Option */}
            <div className="border-2 border-[#E5E7EB] rounded-lg p-5 mb-4">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 bg-[#E5E7EB] rounded-lg flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-6 h-6 text-[#6B7280]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#111827] mb-1">Betal direkte til fagperson</h3>
                  <p className="text-[13px] text-[#6B7280]">
                    Avtal betalingsdetaljer direkte med fagpersonen. Ingen gebyr fra Håndtverkeren.
                  </p>
                </div>
              </div>
              <button
                onClick={handlePayDirectly}
                className="w-full h-12 border-2 border-[#E5E7EB] text-[#111827] rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              >
                Avtal direkte betaling
              </button>
            </div>

            <button
              onClick={() => setShowEscrowModal(false)}
              className="w-full text-[14px] text-[#6B7280] hover:text-[#111827] transition-colors"
            >
              Avbryt
            </button>
          </div>
        </div>
      )}
    </div>
  );
}