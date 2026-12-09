
import PageLayout from "../components/layout/PageLayout";

function About() {
  return (
    <PageLayout>
      <section className="px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#D5AD65]">
            About Ceylon Blue Way
          </p>

          <h1 className="mb-6 max-w-3xl text-4xl font-bold leading-tight text-white md:text-5xl">
            Connecting Sri Lankan Quality with Global Markets
          </h1>

          <p className="max-w-3xl text-lg leading-8 text-slate-200">
            Ceylon Blue Way International is focused on connecting
            international buyers with quality products sourced from Sri Lanka.
            We aim to make global sourcing reliable, transparent, and simple.
          </p>
        </div>
      </section>
    </PageLayout>
  );
}

export default About;
