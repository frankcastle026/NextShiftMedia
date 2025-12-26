"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center gap-5 px-6">
      <motion.h1 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="text-6xl font-bold"
      >
        Igniting <span className="text-primary">Digital Growth</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 1 }}
        className="text-gray-300 max-w-xl"
      >
        We’re a creative media agency empowering brands through content, design &
        strategic marketing.
      </motion.p>

      <motion.a
        href="/services"
        whileHover={{ scale: 1.1, boxShadow: "0px 0px 15px rgba(10,255,239,0.7)" }}
        className="mt-6 px-8 py-3 bg-primary text-dark font-bold rounded-full shadow-glow"
      >
        Explore Services
      </motion.a>
    </section>
  );
}
