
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
    <section className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
            Simple Process
          </span>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-slate-900">
            How It Works
          </h2>

          <p className="mt-4 text-slate-600 leading-relaxed">
            Getting started with Ceylon Blue Way is simple.
            Follow four easy steps to connect with quality
            Sri Lankan export products.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-slate-200/60"
              >

                {/* Step Number & Icon */}
                <div className="relative mb-7">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition-colors duration-300 group-hover:bg-emerald-700 group-hover:text-white">
                    <Icon size={28} strokeWidth={1.8} />
                  </div>

                  <span className="absolute -top-3 -right-2 flex h-8 w-8 items-center justify-center rounded-full border border-emerald-100 bg-white text-sm font-bold text-emerald-700">
                    {step.number}
                  </span>
                </div>

                <h3 className="mb-3 text-lg font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="text-sm leading-7 text-slate-600">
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
