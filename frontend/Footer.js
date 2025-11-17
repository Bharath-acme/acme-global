     "use client";
import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Facebook,
  Instagram,
} from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#0a1628] via-[#1e3a5f] to-[#0f2847] text-white py-16">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* 1️⃣ Company Info */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img
              src="/media/acme_logo.png"
              alt="ACME Global Logo"
              className="w-28 h-auto object-contain"
            />
          </div>
          <p className="flex items-start gap-2 mb-3 text-sm">
            <MapPin size={18} className="mt-1" />
            504 & 506, 4th Floor, KTC Illumination,<br />
            HITEC City, Madhapur, Hyderabad,<br />
            Telangana 500081, India
          </p>
          <p className="flex items-center gap-2 text-sm"><Mail size={18} /> support@acmeglobal.tech</p>
          <p className="flex items-center gap-2 text-sm"><Phone size={18} /> +91 4040117942</p>
          <p className="flex items-center gap-2 text-sm"><Phone size={18} /> +973 77996640</p>
          <p className="flex items-center gap-2 text-sm"><Phone size={18} /> +973 33601101</p>
          <p className="flex items-center gap-2 text-sm"><Phone size={18} /> +965 98839566</p>
        </div>

        {/* 2️⃣ Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <div className="flex flex-col space-y-2 text-sm">
            <Link href="/" className="hover:text-indigo-400 transition">Home</Link>
            <Link href="#about" className="hover:text-indigo-400 transition">About Us</Link>
            <Link href="#services" className="hover:text-indigo-400 transition">Services</Link>
            <Link href="#blogs" className="hover:text-indigo-400 transition">Blogs</Link>
            <Link href="#career" className="hover:text-indigo-400 transition">Careers</Link>
            <Link href="#contact" className="hover:text-indigo-400 transition">Contact Us</Link>
            <Link href="#partners" className="hover:text-indigo-400 transition">Partners</Link>
          </div>
        </div>

        {/* 3️⃣ Services */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Our Services</h3>
          <div className="flex flex-col space-y-2 text-sm">
            <Link href="/services/cloud-services" className="hover:text-indigo-400 transition">Cloud Services</Link>
            <Link href="/services/cyber-security" className="hover:text-indigo-400 transition">Cyber Security</Link>
            <Link href="/services/application-services" className="hover:text-indigo-400 transition">Application Development</Link>
            <Link href="/services/remote-infrastructure" className="hover:text-indigo-400 transition">Remote Infrastructure</Link>
            <Link href="/services/offshore-competency-centers" className="hover:text-indigo-400 transition">Offshore Centers</Link>
            <Link href="/services/staff-augmentation-services" className="hover:text-indigo-400 transition">Staff Augmentation</Link>
            <Link href="/services/paydynamics" className="hover:text-indigo-400 transition">Pay Dynamics</Link>
            <Link href="/services/staffdynamics" className="hover:text-indigo-400 transition">Staff Dynamics</Link>
            <Link href="/services/pact-revenue-plus" className="hover:text-indigo-400 transition">Pact Revenue</Link>
          </div>
        </div>

        {/* 4️⃣ Presence */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Our Presence</h3>
          <p className="text-sm mb-3">
            <a href="https://acmeglobal.tech/contact" className="hover:text-indigo-400 transition">
              ACME Global, Hyderabad
            </a>
          </p>
          <ul className="text-sm space-y-2">
            <li>
              <a href="https://acme.tech/contact" className="hover:text-indigo-400 transition">
                Almoayyed Computers, Bahrain
              </a>
            </li>
            <li>
              <a href="http://www.alghanimalmoayyed.tech/contact" className="hover:text-indigo-400 transition">
                Alghanim Almoayyed, Kuwait
              </a>
            </li>
          </ul>
        </div>

        {/* 5️⃣ Contact / Socials */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
          <p className="text-sm mb-5">
            Stay connected with us through social media and email.
          </p>
          <div className="flex space-x-5 mt-2">
            <a
              href="https://in.linkedin.com/company/acme-global-hub-in"
              aria-label="LinkedIn"
              target="_blank"
              className="hover:text-indigo-400 transition"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://www.instagram.com/almoayyedcomputers/?hl=en"
              target="_blank"
              aria-label="Instagram"
              className="hover:text-indigo-400 transition"
            >
              <Instagram size={24} />
            </a>
            <a
              href="https://www.facebook.com/almoayyedcomputers"
              target="_blank"
              aria-label="Facebook"
              className="hover:text-indigo-400 transition"
            >
              <Facebook size={24} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-12 border-t border-gray-500 pt-5 text-center text-sm text-gray-300">
        © {new Date().getFullYear()} ACME Global. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
