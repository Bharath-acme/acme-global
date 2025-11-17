"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Code,
  Server,
  Globe,
  Cloud,
  Users,
  ArrowRight,
  Mail,
  Phone,
  Linkedin,
  Facebook,
  ChevronDown,
  Lock,
  MessageCircle,
} from "lucide-react";
import Footer from "./Footer";
import { services } from "@/lib/services";
import Link from "next/link";
import Image from "next/image";



export default function LandingPage() {
  // ✅ Navbar
  const Navbar = () => (
    <nav className="fixed w-full top-0 left-0 z-50 bg-white/90 backdrop-blur border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
         <img src="/media/ACME_Global_logo.png" alt="Company Logo" width={180} height={40} />

        </div>
        <ul className="pl-70 hidden md:flex space-x-8 text-gray-700 font-medium">
          <li><a href="#about" className="hover:text-blue-600 transition">About Us</a></li>
          <li><a href="#services" className="hover:text-blue-600 transition">Services</a></li>
          <li><a href="#blogs" className="hover:text-blue-600 transition">Blogs</a></li>
          <li><a href="#contact" className="hover:text-blue-600 transition">Contact Us</a></li>
          <li><a href="#career" className="hover:text-blue-600 transition">Careers</a></li>
          <li><a href="#partners" className="hover:text-blue-600 transition">Partners</a></li>
        </ul>
        <button className="hidden md:block px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition cursor-pointer">
          Get Started
        </button>
      </div>
    </nav>
  );

  // ✅ Hero Section
  const Hero = () => (
  <section
    className="relative bg-cover bg-top bg-no-repeat h-[100vh] flex items-center justify-right px-6 lg:px-10"
    style={{ backgroundImage: "url('/media/Pic_8.jpg')" }}
  >
    {/* Overlay */}
    <div className="absolute inset-0 bg-black/50"></div>

    {/* Text Content */}
    <motion.div
      className="relative z-10 max-w-3xl text-center text-white px-6"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <h1 className="text-6xl lg:text-6xl font-extrabold leading-tight mb-8">
        Secure your world,{" "}
        <span className="text-blue-400">effortlessly today!</span>
      </h1>

      <p className="text-lg lg:text-xl text-gray-200 mb-8">
        Empower your business with advanced cybersecurity solutions designed
        to protect against modern threats and ensure resilience.
      </p>

      <div className="flex flex-wrap justify-center gap-4">
        <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg flex items-center gap-2 transition cursor-pointer">
          Get Started <ArrowRight className="w-5 h-5" />
        </button>
        <button className="px-8 py-3 border border-white text-white hover:bg-white hover:text-blue-700 font-semibold rounded-lg transition">
          Learn More
        </button>
      </div>
    </motion.div>
  </section>
);

  // ✅ Modern About Section
  const About = () => (
    <section
  id="about"
  className="relative py-28 bg-gradient-to-b from-gray-50 via-white to-blue-50 overflow-hidden"
>
  <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
    {/* Left: Images */}
    <motion.div
      className="lg:w-1/2 grid grid-cols-2 gap-5 relative"
      initial={{ opacity: 0, x: -80 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="col-span-2 relative">
        <img
          src="/media/Pic_3.jpg"
          alt="Cybersecurity Monitoring"
          className="rounded-2xl object-cover w-full h-72 shadow-2xl"
        />
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-blue-900/40 to-transparent"></div>
      </div>

      <img
        src="/media/Pic_1.jpg"
        alt="Cloud Infrastructure"
        className="rounded-2xl object-cover h-64 w-full shadow-lg mt-6"
      />
      <img
        src="/media/Pic_4.jpg"
        alt="Application Security"
        className="rounded-2xl object-cover h-64 w-full shadow-lg mt-12"
      />
    </motion.div>

    {/* Right: Content */}
    <motion.div
      className="lg:w-1/2 space-y-8"
      initial={{ opacity: 0, x: 80 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Tagline */}
      <p className="text-blue-600 font-semibold tracking-wide uppercase flex items-center gap-2">
        <ShieldCheck className="w-5 h-5 text-blue-600" /> About Acme Global
      </p>

      {/* Heading */}
      <h2 className="text-4xl font-extrabold leading-snug text-gray-900">
        Empowering Businesses with{" "}
        <span className="text-blue-600">Secure & Scalable</span> Digital Solutions
      </h2>

      {/* Description */}
      <p className="text-gray-600 leading-relaxed text-lg">
        At Acme Global, we combine innovation with reliability to deliver
        enterprise-grade solutions across cybersecurity, cloud infrastructure,
        and application modernization. Our mission is to ensure your business
        thrives in a connected, secure, and data-driven world.
      </p>

      {/* Highlight Box */}
      {/*<motion.div
        className="bg-gradient-to-r from-blue-600 to-blue-400 text-white p-6 rounded-2xl shadow-xl"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <h3 className="font-semibold text-lg mb-1">24/7 Expert Support</h3>
        <p className="text-sm opacity-90">
          Our specialists monitor, protect, and optimize your digital ecosystem
          round the clock — from cloud uptime to security response.
        </p>
      </motion.div> */}

      {/* Features List */}
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-gray-700 mt-4">
        {[
          "Cyber Threat Detection & Response",
          "Cloud Infrastructure Management",
          "Application Performance & Security",
          "Compliance & Risk Assessment",
        ].map((feature, i) => (
          <motion.li
            key={i}
            className="flex items-center gap-3 bg-white rounded-lg p-3 shadow-sm hover:shadow-md transition"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 * i }}
            viewport={{ once: true }}
          >
            <ShieldCheck className="w-5 h-5 text-blue-600 flex-shrink-0" />
            {feature}
          </motion.li>
        ))}
      </ul>

      {/* Contact Button */}
      <div className="flex flex-wrap items-center gap-6 pt-8">
        <div className="flex items-center gap-3 text-blue-700 font-semibold">
          <Phone className="w-6 h-6" /> +91 4040117942
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-400 text-white font-semibold rounded-lg flex items-center gap-2 hover:shadow-lg transition"
        >
          Learn More <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>
    </motion.div>
  </div>

  {/* Decorative Blur Element */}
  <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-200 blur-[120px] rounded-full opacity-40"></div>
  <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-100 blur-[100px] rounded-full opacity-40"></div>
</section>
);

  // ✅ Services Section
  const Services = () => (
  <section id="services" className="py-20 bg-gray-200">
    <div className="max-w-6xl mx-auto px-6 text-center">
      <h2 className="text-3xl font-bold mb-12 text-gray-900">Our Services</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {services.map((s, i) => (
          <Link key={i} href={`/services/${s.slug}`} passHref>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="cursor-pointer bg-gray-50 p-8 rounded-lg shadow-md hover:shadow-lg transition hover:bg-blue-50"
            >
              <div className="text-blue-600 mb-4">
                {/* Show matching icon dynamically */}
                {s.title.includes("Cloud") && <Cloud className="w-10 h-10" />}
                {s.title.includes("Cyber") && <ShieldCheck className="w-10 h-10" />}
                {s.title.includes("Application") && <Code className="w-10 h-10" />}
                {s.title.includes("Infrastructure") && <Server className="w-10 h-10" />}
                {s.title.includes("Offshore") && <Globe className="w-10 h-10" />}
                {s.title.includes("Staff") && <Users className="w-10 h-10" />}
                {s.title.includes("PayDynamics") && <Lock className="w-10 h-10" />}
                {s.title.includes("PACT") && <ShieldCheck className="w-10 h-10" />}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-blue-600">{s.title}</h3>
              <p className="text-gray-600">{s.desc}</p>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

  // Why Choose Us Section
const WhyChooseUs = () => (
  <section
    id="why-choose-us"
    className="text-white bg-gradient-to-br from-[#0a1628] via-[#1e3a5f] to-[#0f2847] text-gray-800 relative  py-12 pt-25"
  >
    <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12">
      {/* Left - Image */}
      <motion.div
        className="lg:w-1/2"
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <img
          src="/media/pic_5.jpg"
          alt="Cybersecurity Professionals"
          className="rounded-2xl shadow-2xl w-full h-150 object-cover"
        />
      </motion.div>

      {/* Right - Content */}
      <motion.div
        className="lg:w-1/2 space-y-8"
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p className="uppercase text-blue-400 font-semibold tracking-wide flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-blue-400" /> Why Choose Us
        </p>

        <h2 className="text-4xl font-extrabold leading-snug text-white">
          Reliable solutions for{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
            cybersecurity excellence
          </span>
        </h2>

        {/* Features List */}
        <div className="space-y-6 mt-8">
          {[
            {
              title: "Expertise And Experience",
              desc: "A team of seasoned cybersecurity professionals with extensive industry knowledge.",
              icon: <Lock className="w-6 h-6" />,
            },
            {
              title: "Proactive Security Approach",
              desc: "Focused on preventing threats before they impact your system, not just reacting after the fact.",
              icon: <ShieldCheck className="w-6 h-6" />,
            },
            {
              title: "Tailored Training Programs",
              desc: "Educating your team on security best practices to reduce human error and enhance vigilance.",
              icon: <Code className="w-6 h-6" />,
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{
                scale: 1.05,
                transition: { type: "spring", stiffness: 300 },
              }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className={`p-6 rounded-2xl shadow-lg flex items-start gap-4 bg-gradient-to-r from-gray-900 to-cyan-500 hover:from-blue-600 hover:to-cyan-400 transition-all duration-500`}
            >
              <div className="flex-shrink-0 p-3 bg-white/10 rounded-full">
                <div className="text-blue-300 group-hover:text-white transition-colors duration-300">
                  {item.icon}
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1 group-hover:text-white transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-300">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);


  // ✅ FAQ Section
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "What services does ACME Global offer?",
      a: "We specialize in cybersecurity, cloud services, application security, and IT infrastructure management — ensuring complete protection for your business.",
    },
    {
      q: "Is 24/7 support available?",
      a: "Yes! Our global security operations team offers round-the-clock monitoring, threat detection, and incident response to keep your systems secure at all times.",
    },
    {
      q: "Can I get a custom cybersecurity solution?",
      a: "Absolutely. Every business is unique — we tailor security frameworks based on your organization’s size, structure, and compliance needs.",
    },
    {
      q: "How can I contact ACME Global?",
      a: "You can reach us via email, LinkedIn, or our 24/7 support hotline for immediate assistance from our experts.",
    },
  ];

  return (
    <section
      id="faq"
      className="py-24 bg-gradient-to-b from-gray-50 to-gray-100 relative overflow-hidden"
    >
      {/* Decorative Blurs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-300/30 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-300/20 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-14">
        {/* Left Column — Image with Animation */}
        <motion.div
          className="lg:w-1/2 relative"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/media/Pic_2.jpg"
              alt="FAQ Illustration"
              width={600}
              height={400}
              className="w-full h-auto object-cover"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/40 to-transparent"></div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="absolute bottom-6 left-6 bg-blue-600 text-white px-5 py-3 rounded-xl shadow-lg"
            >
              <p className="font-semibold text-lg">We’re here to help 24/7</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Column — FAQ Content */}
        <div className="lg:w-1/2">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <p className="uppercase text-blue-600 font-semibold tracking-wide flex items-center gap-2">
              <MessageCircle className="w-5 h-5" /> FAQ
            </p>
            <h2 className="text-4xl font-extrabold text-gray-900 mt-3">
              Frequently Asked{" "}
              <span className="text-blue-600">Questions</span>
            </h2>
            <p className="text-gray-600 mt-3">
              Find answers to the most common queries about our cybersecurity
              services and support.
            </p>
          </motion.div>

          {/* FAQ Accordion */}
          <div className="space-y-5">
            {faqs.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                  className={`rounded-2xl shadow-md transition-all duration-300 ${
                    isOpen
                      ? "bg-white border-l-4 border-blue-600"
                      : "bg-white/80 hover:bg-white"
                  }`}
                >
                  {/* Question Header */}
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex justify-between items-center px-6 py-5 text-left"
                  >
                    <span className="text-lg font-semibold text-gray-800">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-blue-600 transform transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Animated Answer */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4 }}
                        className="px-6 pb-5 text-gray-600 border-t border-gray-100"
                      >
                        {item.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

  // ✅ CTA Section
  const CTA = () => (
    <motion.section
      id="contact"
      className="py-20 bg-blue-600 text-white text-center"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">Ready to elevate your security?</h2>
        <p className="text-lg mb-8">Let’s work together to protect your digital future.</p>
        <button className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition">
          Contact Us
        </button>
      </div>
    </motion.section>
  );

  // ✅ Blogs Section

 const Blogs = () => (
  <section id="blogs" className="py-24 bg-white">
    <div className="max-w-6xl mx-auto px-6 text-center">
      <h2 className="text-4xl font-extrabold mb-12 text-gray-900">
        Latest <span className="text-blue-600">Insights & Blogs</span>
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            image: "/media/Pic_7.jpg",
            title: "Understanding Cybersecurity Threats in 2024",
            desc: "Stay ahead by learning about the latest cybersecurity threats and how to protect your business.",
          },
          {
            image: "/media/Pic_6.jpg",
            title: "Top 5 Cloud Security Best Practices",
            desc: "Discover essential best practices to ensure your cloud infrastructure remains secure and compliant.",
          },
          {
            image: "/media/blog1.jpg",
            title: "The Importance of Employee Cybersecurity Training",
            desc: "Learn why educating your employees is crucial in defending against modern cyber threats.",
          },
        ].map((blog, index) => (
          <motion.div
            key={index}
            className="relative rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            whileHover={{ scale: 1.03 }}
            viewport={{ once: true }}
          >
            {/* Background Image */}
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

            {/* Text Content */}
            <div className="absolute bottom-0 left-0 right-0 text-left text-white p-6">
              <h3 className="text-2xl font-semibold mb-2">{blog.title}</h3>
              <p className="text-sm text-gray-200 mb-4">{blog.desc}</p>
              <button className="inline-flex items-center text-blue-400 font-semibold hover:text-blue-300 transition">
                Read More <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

  // ✅ Page Composition
  return (
    <main className="font-sans bg-gray-50 text-gray-900">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <FAQ />
      <Blogs />
      <CTA />
    </main>
  );
}
