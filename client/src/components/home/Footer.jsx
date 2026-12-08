
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Products", href: "/products" },
  { name: "Contact Us", href: "/contact" },
];

const products = [
  "Coconut Products",
  "Rubber Products",
  "Ceylon Cinnamon",
  "Sri Lankan Spices",
];

export default function Footer() {
  return (
    <footer className="bg-emerald-950 text-white">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-14">

          {/* Company Info */}
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Ceylon <span className="text-emerald-400">Blue Way</span>
            </h2>

            <p className="text-sm text-emerald-100/70 leading-7 mt-5 max-w-xs">
              Connecting Sri Lankan products with global markets
              through reliable sourcing and trusted business
              relationships.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-7">
              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-emerald-600 transition-colors"
              >
                <FaFacebookF size={19} />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-emerald-600 transition-colors"
              >
                <FaInstagram size={19} />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-emerald-600 transition-colors"
              >
                <FaLinkedinIn size={19} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-emerald-100/70 hover:text-white transition-colors inline-flex items-center gap-2"
                  >
                    {link.name}
                    <ArrowUpRight size={13} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Our Products</h3>

            <ul className="space-y-4">
              {products.map((product) => (
                <li key={product}>
                  <a
                    href="/products"
                    className="text-sm text-emerald-100/70 hover:text-white transition-colors"
                  >
                    {product}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Get In Touch</h3>

            <div className="space-y-5">

              <div className="flex items-start gap-3">
                <Mail size={19} className="text-emerald-400 shrink-0 mt-1" />
                <span className="text-sm text-emerald-100/70">
                  Contact us via our inquiry page.
                </span>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={19} className="text-emerald-400 shrink-0 mt-1" />
                <span className="text-sm text-emerald-100/70">
                  Get in touch with our team.
                </span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={19} className="text-emerald-400 shrink-0 mt-1" />
                <span className="text-sm text-emerald-100/70">
                  Sri Lanka
                </span>
              </div>

              <a
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 hover:text-white transition-colors"
              >
                Contact Our Team
                <ArrowUpRight size={16} />
              </a>

            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 pt-7 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-xs text-emerald-100/50 text-center">
            © {new Date().getFullYear()} Ceylon Blue Way International Pvt Ltd.
            All rights reserved.
          </p>

          <p className="text-xs text-emerald-100/50">
            Connecting Sri Lanka with the World.
          </p>

        </div>
      </div>
    </footer>
  );
}
