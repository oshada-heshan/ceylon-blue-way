
import { ArrowRight, Globe2 } from "lucide-react";

export default function ExportCTA() {
  return (
    <section className="py-20 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative overflow-hidden rounded-3xl bg-[#102B46] px-7 py-16 md:px-16 md:py-20">

          {/* Decorative Elements */}
          <div className="absolute -top-24 -right-20 w-80 h-80 rounded-full bg-[#D5AD65]/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full bg-[#1E5367]/40 blur-3xl" />

          <div className="relative z-10 max-w-3xl mx-auto text-center">

            <div className="mb-7 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#D5AD65]">
              <Globe2 size={30} strokeWidth={1.6} />
            </div>

            <span className="block text-sm font-semibold uppercase tracking-[0.2em] text-[#D5AD65]">
              Let's Work Together
            </span>

            <h2 className="mt-4 text-3xl md:text-5xl font-bold text-white leading-tight">
              Ready to Source Premium
              <span className="text-[#D5AD65]"> Sri Lankan Products?</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-200/80 md:text-lg">
              Connect your business with quality Sri Lankan products.
              Share your requirements with us and let's explore
              new opportunities together.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">

              <a
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#D5AD65] px-8 py-4 font-bold text-[#102B46] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E5C58D] sm:w-auto"
              >
                Send an Inquiry
                <ArrowRight size={19} />
              </a>

              <a
                href="/products"
                className="inline-flex w-full items-center justify-center rounded-xl border border-white/30 px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-white/10 sm:w-auto"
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
