"use client";
import { motion } from "framer-motion";

export default function ServiceCard({ title, desc }: { title: string; desc: string }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.05, borderColor: "#0AFFEF" }}
      className="p-6 border border-secondary bg-secondary/30 rounded-xl shadow-glow"
    >
      <h2 className="text-xl font-semibold mb-3 text-primary">{title}</h2>
      <p className="text-gray-300">{desc}</p>
    </motion.div>
  );
}
