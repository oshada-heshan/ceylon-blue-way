import {
  ShieldCheck,
  Truck,
  Globe2,
  Headset,
} from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description:
      "We are committed to delivering consistent quality through carefully selected Sri Lankan products.",
  },
  {
    icon: Truck,
    title: "Reliable Sourcing",
    description:
      "Our trusted sourcing network helps connect buyers with dependable local suppliers.",
  },
  {
    icon: Globe2,
    title: "Global Reach",
    description:
      "We connect Sri Lankan products with international markets and business opportunities.",
  },
  {
    icon: Headset,
    title: "Customer Focus",
    description:
      "We provide dedicated support throughout the sourcing and export process.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
            Why Choose Us
          </span>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-slate-900">
            Your Trusted Partner for
            <span className="text-emerald-700"> Sri Lankan Exports</span>
          </h2>

          <p className="mt-4 text-slate-600 leading-relaxed">
            We bring together quality products, reliable sourcing,
            and dedicated service to create seamless international
            business connections.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <div
                key={index}
                className="group bg-white border border-slate-200 rounded-2xl p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-slate-200/60"
              >
                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 mb-6 transition-colors duration-300 group-hover:bg-emerald-700 group-hover:text-white">
                  <Icon size={28} strokeWidth={1.8} />
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-3">
                  {benefit.title}
                </h3>

                <p className="text-sm text-slate-600 leading-7">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
