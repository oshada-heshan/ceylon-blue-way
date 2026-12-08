
import Navbar from "../components/layout/Navbar";
import Footer from "../components/home/Footer";

function About() {
  return (
    <main>
      <Navbar />

      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-700">
            About Ceylon Blue Way
          </p>

          <h1 className="mb-6 max-w-3xl text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
            Connecting Sri Lankan Quality with Global Markets
          </h1>

          <p className="max-w-3xl text-lg leading-8 text-slate-600">
            Ceylon Blue Way International is focused on connecting
            international buyers with quality products sourced from Sri Lanka.
            We aim to make global sourcing reliable, transparent, and simple.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default About;
