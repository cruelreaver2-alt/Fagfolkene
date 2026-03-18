import { Link } from "react-router";
import { Rocket, X } from "lucide-react";
import { useState } from "react";

export function TestPilotBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:bottom-6 md:left-6 md:right-auto md:max-w-md">
      <div className="bg-gradient-to-r from-[#E07B3E] to-[#d16f35] text-white shadow-2xl md:rounded-2xl overflow-hidden">
        <div className="relative p-4 sm:p-6">
          {/* Close button */}
          <button
            onClick={() => setDismissed(true)}
            className="absolute top-2 right-2 p-1 hover:bg-white/20 rounded-full transition-colors"
            aria-label="Lukk"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Content */}
          <div className="flex items-start gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Rocket className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold mb-1">Bli testpilot!</h3>
              <p className="text-sm text-white/90">
                Kun 50 plasser • 100% gratis • Ubegrenset kunder
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <Link
            to="/pilot"
            className="block w-full bg-white text-[#E07B3E] py-3 px-6 rounded-lg font-bold text-center hover:bg-gray-100 transition-colors shadow-lg"
          >
            Meld deg på nå →
          </Link>

          {/* Small text */}
          <p className="text-xs text-white/70 text-center mt-3">
            Ingen binding • Alle funksjoner • Eksklusiv early access
          </p>
        </div>
      </div>
    </div>
  );
}
