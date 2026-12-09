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
    <section className="min-h-full py-8 text-white sm:py-10 xl:py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="mx-auto mb-6 max-w-2xl text-center sm:mb-8 xl:mb-14">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D5AD65]">
            Why Choose Us
          </span>

          <h2 className="mt-3 text-2xl font-bold text-white md:text-3xl xl:text-4xl">
            Your Trusted Partner for
            <span className="text-[#D5AD65]"> Sri Lankan Exports</span>
          </h2>

          <p className="mt-3 leading-relaxed text-slate-200 xl:mt-4">
            We bring together quality products, reliable sourcing,
            and dedicated service to create seamless international
            business connections.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4 md:gap-4 xl:gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <div
                key={index}
                className="group rounded-2xl border border-white/15 bg-[#173858]/95 p-4 transition-all duration-300 hover:-translate-y-2 hover:bg-[#1E5367] hover:shadow-xl hover:shadow-slate-900/30 xl:p-7"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#D5AD65] text-[#102B46] transition-colors duration-300 group-hover:bg-white xl:mb-6 xl:h-14 xl:w-14">
                  <Icon size={24} strokeWidth={1.8} />
                </div>

                <h3 className="mb-3 text-lg font-bold text-white">
                  {benefit.title}
                </h3>

                <p className="text-sm leading-7 text-slate-200">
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
