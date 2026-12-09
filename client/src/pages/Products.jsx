
import PageLayout from "../components/layout/PageLayout";

function Products() {
  return (
    <PageLayout>
      <section className="min-h-[60vh] px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#D5AD65]">
            Our Products
          </p>

          <h1 className="mb-5 text-4xl font-bold text-white md:text-5xl">
            Explore Our Export Products
          </h1>

          <p className="max-w-2xl text-lg leading-8 text-slate-200">
            Discover premium-quality Sri Lankan products sourced with care
            and delivered to international markets.
          </p>
        </div>
      </section>
    </PageLayout>
  );
}

export default Products;
