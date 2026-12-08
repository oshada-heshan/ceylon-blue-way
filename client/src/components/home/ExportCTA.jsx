
import { ArrowRight, Globe2 } from "lucide-react";

export default function ExportCTA() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative overflow-hidden rounded-3xl bg-emerald-950 px-7 py-16 md:px-16 md:py-20">

          {/* Decorative Elements */}
          <div className="absolute -top-24 -right-20 w-80 h-80 rounded-full bg-emerald-800/40 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full bg-teal-700/20 blur-3xl" />

          <div className="relative z-10 max-w-3xl mx-auto text-center">

            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/10 text-emerald-300 mb-7">
              <Globe2 size={30} strokeWidth={1.6} />
            </div>

            <span className="block text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
              Let's Work Together
            </span>

            <h2 className="mt-4 text-3xl md:text-5xl font-bold text-white leading-tight">
              Ready to Source Premium
              <span className="text-emerald-300"> Sri Lankan Products?</span>
            </h2>

            <p className="mt-6 text-base md:text-lg text-emerald-100/80 leading-relaxed max-w-2xl mx-auto">
              Connect your business with quality Sri Lankan products.
              Share your requirements with us and let's explore
              new opportunities together.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">

              <a
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white text-emerald-950 px-8 py-4 rounded-xl font-bold hover:bg-emerald-50 transition-all duration-300 hover:-translate-y-1"
              >
                Send an Inquiry
                <ArrowRight size={19} />
              </a>

              <a
                href="/products"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl border border-white/30 text-white font-semibold hover:bg-white/10 transition-all duration-300"
              >
                Explore Products
              </a>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
