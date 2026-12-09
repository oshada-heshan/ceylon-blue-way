
import {
  Search,
  MessageSquareText,
  FileText,
  PackageCheck,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Explore Products",
    description:
      "Browse our range of premium Sri Lankan export products and discover what suits your business.",
  },
  {
    number: "02",
    icon: MessageSquareText,
    title: "Send an Inquiry",
    description:
      "Share your product requirements, quantities, and destination with our team.",
  },
  {
    number: "03",
    icon: FileText,
    title: "Receive a Quotation",
    description:
      "Our team will review your requirements and provide relevant product and pricing details.",
  },
  {
    number: "04",
    icon: PackageCheck,
    title: "Confirm Your Order",
    description:
      "Proceed with your sourcing requirements and let us assist you with the next steps.",
  },
];

export default function HowItWorks() {
  return (
    <section className="min-h-full py-8 text-white sm:py-10 xl:py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8 xl:mb-14">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#9A6E22]">
            Simple Process
          </span>

          <h2 className="mt-3 text-2xl font-bold text-white md:text-3xl xl:text-4xl">
            How It Works
          </h2>

          <p className="mt-3 leading-relaxed text-slate-200 xl:mt-4">
            Getting started with Ceylon Blue Way is simple.
            Follow four easy steps to connect with quality
            Sri Lankan export products.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 xl:gap-6">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative rounded-2xl border border-white/15 bg-[#173858]/95 p-4 transition-all duration-300 hover:-translate-y-2 hover:bg-[#1E5367] hover:shadow-xl hover:shadow-slate-900/30 xl:p-7"
              >

                {/* Step Number & Icon */}
                <div className="relative mb-4 xl:mb-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D5AD65] text-[#102B46] transition-colors duration-300 group-hover:bg-white xl:h-14 xl:w-14">
                    <Icon size={24} strokeWidth={1.8} />
                  </div>

                  <span className="absolute -top-3 -right-2 flex h-8 w-8 items-center justify-center rounded-full border border-[#D5AD65]/50 bg-[#102B46] text-sm font-bold text-[#D5AD65]">
                    {step.number}
                  </span>
                </div>

                <h3 className="mb-3 text-lg font-bold text-white">
                  {step.title}
                </h3>

                <p className="text-sm leading-7 text-slate-200">
                  {step.description}
                </p>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
