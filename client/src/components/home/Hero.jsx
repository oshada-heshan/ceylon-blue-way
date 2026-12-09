
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Globe2,
  ShieldCheck,
  PackageCheck,
} from "lucide-react";

function Hero() {
  return (
    <section className="relative min-h-full overflow-hidden text-white">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-white/10" />

      <div className="relative mx-auto flex min-h-full max-w-7xl flex-col justify-center px-5 py-12 text-center lg:px-8 lg:py-14">
        <div className="w-full">
          <div className="mx-auto mb-7 inline-flex items-center justify-center gap-2 rounded-full border border-[#D5AD65]/40 bg-white/5 px-4 py-2">
            <Globe2 size={15} className="text-[#D5AD65]" />
            <span className="text-xs font-medium tracking-wide text-[#E5D2AE]">
              YOUR TRUSTED SRI LANKAN SOURCING PARTNER
            </span>
          </div>

          <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Bringing the Best of{" "}
            <span className="text-[#D5AD65]">Sri Lanka</span>{" "}
            to the World.
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Connecting global businesses with trusted Sri Lankan suppliers.
            From premium Ceylon products to reliable sourcing and export
            solutions, we make international trade simpler.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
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

          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-5 border-t border-white/15 pt-8 sm:grid-cols-3">
            <div className="flex items-center justify-center gap-3">
              <ShieldCheck className="shrink-0 text-[#D5AD65]" size={23} />
              <span className="text-xs font-medium text-slate-300">
                Trusted Sourcing
              </span>
            </div>

            <div className="flex items-center justify-center gap-3">
              <PackageCheck className="shrink-0 text-[#D5AD65]" size={23} />
              <span className="text-xs font-medium text-slate-300">
                Quality Focused
              </span>
            </div>

            <div className="flex items-center justify-center gap-3">
              <Globe2 className="shrink-0 text-[#D5AD65]" size={23} />
              <span className="text-xs font-medium text-slate-300">
                Global Reach
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
