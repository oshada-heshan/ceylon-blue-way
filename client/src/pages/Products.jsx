
import Navbar from "../components/layout/Navbar";
import Footer from "../components/home/Footer";

function Products() {
  return (
    <main>
      <Navbar />

      <section className="min-h-[60vh] bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-700">
            Our Products
          </p>

          <h1 className="mb-5 text-4xl font-bold text-slate-900 md:text-5xl">
            Explore Our Export Products
          </h1>

          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            Discover premium-quality Sri Lankan products sourced with care
            and delivered to international markets.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Products;
