"use client";
import { motion } from "framer-motion";

export default function Home() {

  return (
    <div className=" text-white min-h-screen flex flex-col justify-center items-center px-6">
      {/* Hero Section */}
      <motion.h1
        className="text-4xl md:text-6xl font-bold"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >{`Hi, I'm `}<span className="text-blue-400">Feriyal</span>
      </motion.h1>
      <motion.p
        className="text-gray-400 mt-4 text-lg text-center max-w-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        A passionate frontend developer specializing in React, TypeScript, and Tailwind CSS.
      </motion.p>

      
    </div>
  );
}