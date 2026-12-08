
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Globe2,
  ShieldCheck,
  PackageCheck,
} from "lucide-react";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#102B46] text-white">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-white/10" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">

        {/* Left Content */}
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D5AD65]/40 bg-white/5 px-4 py-2">
            <Globe2 size={15} className="text-[#D5AD65]" />
            <span className="text-xs font-medium tracking-wide text-[#E5D2AE]">
              YOUR TRUSTED SRI LANKAN SOURCING PARTNER
            </span>
          </div>

          <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Bringing the Best of{" "}
            <span className="text-[#D5AD65]">Sri Lanka</span>{" "}
            to the World.
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
            Connecting global businesses with trusted Sri Lankan suppliers.
            From premium Ceylon products to reliable sourcing and export
            solutions, we make international trade simpler.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-3 rounded-md bg-[#D5AD65] px-7 py-4 text-sm font-bold text-[#102B46] transition hover:bg-[#E5C58D]"
            >
              Explore Our Products
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-md border border-white/30 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Discuss Your Requirements
            </Link>
          </div>

          {/* Trust points */}
          <div className="mt-12 grid grid-cols-1 gap-5 border-t border-white/15 pt-8 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <ShieldCheck className="shrink-0 text-[#D5AD65]" size={23} />
              <span className="text-xs font-medium text-slate-300">
                Trusted Sourcing
              </span>
            </div>

            <div className="flex items-center gap-3">
              <PackageCheck className="shrink-0 text-[#D5AD65]" size={23} />
              <span className="text-xs font-medium text-slate-300">
                Quality Focused
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Globe2 className="shrink-0 text-[#D5AD65]" size={23} />
              <span className="text-xs font-medium text-slate-300">
                Global Reach
              </span>
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute -inset-4 rounded-2xl bg-[#D5AD65]/10 blur-2xl" />

          <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-sm">
            <img
              src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1000&q=85"
              alt="Premium Ceylon tea"
              className="h-[340px] w-full rounded-xl object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[430px]"
            />

            <div className="absolute bottom-7 left-7 right-7 rounded-xl border border-white/20 bg-[#102B46]/90 p-5 backdrop-blur-md">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D5AD65]">
                From Sri Lanka
              </p>
              <h2 className="mt-2 text-xl font-bold">
                Quality Beyond Borders.
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Sourcing. Connecting. Delivering.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
