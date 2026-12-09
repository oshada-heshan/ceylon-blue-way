
import { ArrowRight, CheckCircle2 } from "lucide-react";

const commitments = [
  "Carefully selected Sri Lankan products",
  "Reliable supplier connections",
  "Commitment to quality and transparency",
  "Long-term international partnerships",
];

export default function AboutUs() {
  return (
    <section className="overflow-hidden py-20 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Image */}
          <div className="relative">
            <div className="group rounded-3xl overflow-hidden">
              <img
                src="/images/sri-lanka-export.jpg"
                alt="Sri Lankan export products"
                className="w-full h-[350px] object-cover transition-transform duration-700 group-hover:scale-105 md:h-[480px]"
              />
            </div>

            <div className="absolute -bottom-6 -right-3 max-w-[220px] rounded-2xl bg-[#D5AD65] p-6 text-[#102B46] shadow-xl md:-right-6">
              <p className="text-2xl font-bold">Sri Lanka</p>
              <p className="mt-1 text-sm text-[#102B46]/80">
                Connecting local excellence with global opportunities.
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="pt-6 lg:pt-0">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#9A6E22]">
              About Ceylon Blue Way
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-white md:text-4xl">
              Bringing the Best of
              <span className="text-[#D5AD65]"> Sri Lanka </span>
              to the World
            </h2>

            <p className="mt-6 leading-8 text-slate-200">
              Ceylon Blue Way International is focused on connecting
              Sri Lankan products with international markets through
              reliable sourcing and customer-focused export solutions.
            </p>

            <p className="mt-4 leading-8 text-slate-200">
              We aim to build lasting business relationships by
              prioritizing product quality, transparency, and
              dependable service throughout the sourcing process.
            </p>

            {/* Commitments */}
            <div className="mt-7 space-y-4">
              {commitments.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="mt-1 shrink-0 text-[#9A6E22]"
                  />
                  <p className="text-sm font-medium text-slate-200">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="/about"
              className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#D5AD65] px-7 py-3.5 font-semibold text-[#102B46] transition-all duration-300 hover:bg-[#E5C58D]"
            >
              Learn More About Us
              <ArrowRight size={18} />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
