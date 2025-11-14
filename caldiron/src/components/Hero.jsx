import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">

      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/bb.jpg"
          alt="Bone Health"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0  " />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 text-center lg:text-left"
          >

            {/* Small title */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="space-y-3"
            >
              <h1 className="text-xl sm:text-4xl md:text-3xl font-bold leading-tight">
                <span className="text-red-600">Rebuild</span>
                <br />
                <span className="text-white">Strength Protect Every Bone </span>
              </h1>
            </motion.div>

            {/* Main Title */}
            <h1 className="text-7xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight">
              CalDiron™
            </h1>

            {/* Subtitle */}
            <span className="block text-base sm:text-lg md:text-xl lg:text-2xl font-normal mt-2 bg-gradient-to-r from-red-700 to-gray-700 bg-clip-text text-transparent">
              Calcitriol 0.25, Calcium Carbonate 500 mg, Zinc Sulphate Monohydrate 7.5 mg
            </span>

            {/* Description */}
            <motion.p
              className="text-2xl  sm:text-7xl md:text-xl text-white max-w-xl mx-auto lg:mx-0 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
             A Therapeutic Strategy to Correct Distributed Calcium Metabolism <br />
               The formulation supports joint and bone wellness, helps maintain normal 
              bone density, and enhances calcium absorption.
            </motion.p>
          </motion.div>

          {/* RIGHT SIDE — KEEPING YOUR ORIGINAL HEADLINE + CTA */}
         
        </div>
      </div>

    </section>
  );
};

export default Hero;
