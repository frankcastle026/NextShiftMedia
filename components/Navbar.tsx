"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -80, opacity: 0 }} 
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed w-full z-50 backdrop-blur-lg bg-secondary/30 border-b border-primary/20"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-primary font-bold text-xl">NextShift Media</Link>
        <ul className="flex gap-6 text-sm">
          <li><Link href="/services" className="hover:text-primary">Services</Link></li>
          <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
        </ul>
      </div>
    </motion.nav>
  );
}
