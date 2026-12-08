
import Navbar from "../components/layout/Navbar";
import Footer from "../components/home/Footer";
import {
  Search,
  ShieldCheck,
  Globe,
  Headset,
} from "lucide-react";

const services = [
  {
    icon: Search,
    title: "Product Sourcing",
    description:
      "We help international buyers find suitable Sri Lankan products based on their requirements.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description:
      "We focus on product quality and reliable sourcing to support buyer confidence.",
  },
  {
    icon: Globe,
    title: "Export Coordination",
    description:
      "We coordinate the sourcing process to help connect Sri Lankan suppliers with global buyers.",
  },
  {
    icon: Headset,
    title: "Buyer Support",
    description:
      "Our team is ready to assist buyers with product inquiries and sourcing requirements.",
  },
];

function Services() {
  return (
    <main>
      <Navbar />

      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-700">
              What We Offer
            </p>

            <h1 className="mb-5 text-4xl font-bold text-slate-900 md:text-5xl">
              Our Export Services
            </h1>

            <p className="text-lg leading-8 text-slate-600">
              We support international buyers through reliable sourcing,
              quality-focused processes, and professional export coordination.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={index}
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon size={28} />
                  </div>

                  <h2 className="mb-3 text-xl font-semibold text-slate-900">
                    {service.title}
                  </h2>

                  <p className="leading-7 text-slate-600">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Services;
