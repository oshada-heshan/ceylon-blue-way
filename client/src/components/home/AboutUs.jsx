
import { ArrowRight, CheckCircle2 } from "lucide-react";

const commitments = [
  "Carefully selected Sri Lankan products",
  "Reliable supplier connections",
  "Commitment to quality and transparency",
  "Long-term international partnerships",
];

export default function AboutUs() {
  return (
    <section className="bg-slate-50 py-20 overflow-hidden">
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

            <div className="absolute -bottom-6 -right-3 md:-right-6 bg-emerald-800 text-white rounded-2xl p-6 shadow-xl max-w-[220px]">
              <p className="text-2xl font-bold">Sri Lanka</p>
              <p className="text-sm text-emerald-100 mt-1">
                Connecting local excellence with global opportunities.
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="pt-6 lg:pt-0">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
              About Ceylon Blue Way
            </span>

            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              Bringing the Best of
              <span className="text-emerald-700"> Sri Lanka </span>
              to the World
            </h2>

            <p className="mt-6 text-slate-600 leading-8">
              Ceylon Blue Way International is focused on connecting
              Sri Lankan products with international markets through
              reliable sourcing and customer-focused export solutions.
            </p>

            <p className="mt-4 text-slate-600 leading-8">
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
                    className="text-emerald-700 shrink-0 mt-1"
                  />
                  <p className="text-sm font-medium text-slate-700">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="/about"
              className="inline-flex items-center gap-3 mt-9 bg-emerald-800 hover:bg-emerald-900 text-white px-7 py-3.5 rounded-lg font-semibold transition-all duration-300"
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
