
import PageLayout from "../components/layout/PageLayout";
import { Mail, MapPin, MessageSquare } from "lucide-react";

function Contact() {
  return (
    <PageLayout>
      <section className="px-6 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#D5AD65]">
              Get In Touch
            </p>

            <h1 className="mb-6 text-4xl font-bold leading-tight text-white md:text-5xl">
              Let's Discuss Your Sourcing Requirements
            </h1>

            <p className="mb-10 max-w-xl text-lg leading-8 text-slate-200">
              Looking for quality Sri Lankan products? Contact our team
              and tell us what you need. We would be happy to assist you.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-[#D5AD65] p-3 text-[#102B46]">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Email</h3>
                  <p className="text-slate-200">
                    Contact us through our inquiry form.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-[#D5AD65] p-3 text-[#102B46]">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Location</h3>
                  <p className="text-slate-200">Sri Lanka</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-[#D5AD65] p-3 text-[#102B46]">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Buyer Inquiries</h3>
                  <p className="text-slate-200">
                    Send us your product and sourcing requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-[#173858]/90 p-8 shadow-sm">
            <h2 className="mb-3 text-2xl font-bold text-white">
              Send an Inquiry
            </h2>

            <p className="mb-6 text-slate-200">
              Our inquiry form will be connected to the backend next.
            </p>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#102B46] focus:ring-2 focus:ring-[#D5AD65]/40"
              />

              <input
                type="email"
                placeholder="Business Email"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#102B46] focus:ring-2 focus:ring-[#D5AD65]/40"
              />

              <input
                type="text"
                placeholder="Company Name"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#102B46] focus:ring-2 focus:ring-[#D5AD65]/40"
              />

              <textarea
                rows="5"
                placeholder="Tell us about your requirements..."
                className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#102B46] focus:ring-2 focus:ring-[#D5AD65]/40"
              />

              <button
                type="button"
                disabled
                className="w-full cursor-not-allowed rounded-lg bg-[#D5AD65] px-6 py-3 font-semibold text-[#102B46] opacity-70"
              >
                Inquiry Form Coming Soon
              </button>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

export default Contact;
