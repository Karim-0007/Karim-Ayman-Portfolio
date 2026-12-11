"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import Image from "next/image";
import { memo } from "react";

import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

// Isolated animated SVG icons to prevent parent re-renders
const AnimatedArrowIcon = memo(() => (
  <motion.svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-4 h-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2.2}
    aria-hidden="true"
    style={{ willChange: "transform" }}
    animate={{ x: [0, 5, 0] }}
    transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </motion.svg>
));
AnimatedArrowIcon.displayName = "AnimatedArrowIcon";

const AnimatedDownloadIcon = memo(() => (
  <motion.svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-4 h-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2.2}
    aria-hidden="true"
    style={{ willChange: "transform" }}
    animate={{ y: [0, 4, 0] }}
    transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3" />
  </motion.svg>
));
AnimatedDownloadIcon.displayName = "AnimatedDownloadIcon";

export const HeroContent = memo(() => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-col lg:flex-row p-30 items-center justify-evenly px-2 sm:px-4 md:px-8 lg:px-12 mt-20 md:mt-30 w-full z-[20] gap-12 lg:gap-20 pb-10"
    >
      {/* Content Section */}
      <div className="h-auto w-full lg:w-[60%] flex flex-col gap-5 justify-center text-start rounded-[32px] border border-[#7042f833] bg-[rgba(3,0,20,0.92)] px-4 py-6 sm:px-6 sm:py-8 md:px-10 md:py-10">
        <motion.div
          variants={slideInFromTop}
          className="rounded-[32px] shadow-[0_0_18px_4px_rgba(113,47,255,0.35),0_0_40px_8px_rgba(180,155,255,0.15)]"
          style={{ width: "max-content", willChange: "transform, opacity" }}
        >
          <div className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b]">
            <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5 drop-shadow-[0_0_6px_rgba(180,155,255,0.9)]" />
            <p className="Welcome-text text-[10px] sm:text-[13px] font-semibold">
              Open to Work · Egypt & Gulf
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-4 sm:gap-6 mt-4 sm:mt-6 text-white max-w-[700px] w-auto h-auto"
          style={{ willChange: "transform, opacity" }}
        >
          <h1 className="text-[32px] sm:text-[40px] md:text-[48px] font-bold leading-tight text-white">
            <span className="inline-block bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
              K
            </span>
            arim Ayman 
          </h1>
          <h2 className="text-[20px] sm:text-[24px] md:text-[30px] leading-tight text-white">
            BIM Modeler & Technical Office Draftsman {" "}
            <span className="inline-block font-bold bg-gradient-to-r from-purple-700 to-cyan-500 bg-clip-text text-transparent">
               Structural & Architectural
            </span>
          </h2>
        </motion.div>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-[13px] sm:text-[15px] text-gray-200 my-6 sm:my-10 max-w-[800px] leading-6 sm:leading-7"
          style={{ willChange: "transform, opacity" }}
        >
          BIM Modeler & Technical Office Draftsman with 5+ years of experience specializing in structural shop drawings, reinforcement details, and As-Built documentation for mega infrastructure projects, including the El-Dabaa Nuclear Power Plant. From shop-drawing preparation, concrete-dimension drawings and As-Built documentation to Revit models and quantity take-off, I turn complex site drawings into clear, buildable documents.
        </motion.p>

        <motion.div variants={slideInFromLeft(0.9)} className="flex flex-wrap gap-2 sm:gap-3">
          {["El Dabaa NPP · Units 3 & 4", "12+ Buildings", "AutoCAD · Revit", "As-Built & Revisions", "Shop Drawing", "Web Development"].map((item) => (
            <span key={item} className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3 py-1 text-[11px] sm:text-[12px] font-semibold text-cyan-200">{item}</span>
          ))}
        </motion.div>

        <motion.div
          variants={slideInFromLeft(1)}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2"
          style={{ willChange: "transform, opacity" }}
        >
          {/* Button 1 — View My Work */}
          <a
            href="#projects"
            className="group relative px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl text-white font-semibold text-[14px] sm:text-[15px] text-center cursor-pointer select-none overflow-hidden
              bg-gradient-to-br from-purple-600 to-cyan-500
              shadow-[0_6px_0_0_#3b0764,0_8px_16px_rgba(113,47,255,0.45)]
              hover:shadow-[0_6px_0_0_#3b0764,0_12px_24px_rgba(113,47,255,0.6)]
              active:shadow-[0_2px_0_0_#3b0764,0_4px_8px_rgba(113,47,255,0.5)]
              active:translate-y-1
              transition-all duration-150 ease-out"
            style={{ willChange: "transform" }}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              View My Work
              <AnimatedArrowIcon />
            </span>
          </a>

          {/* Button 2 — Download CV */}
          <a
            href="/PDF/Karim_Ayman_Structural BIM Modeler& Technical_Office_Draftsman_CV .pdf"
            download
            className="group relative px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl text-white font-semibold text-[14px] sm:text-[15px] text-center cursor-pointer select-none overflow-hidden
              bg-[rgba(113,47,255,0.12)] border border-[#7042f88b]
              shadow-[0_6px_0_0_#1a0545,0_8px_16px_rgba(113,47,255,0.25)]
              hover:bg-[rgba(113,47,255,0.22)]
              hover:shadow-[0_6px_0_0_#1a0545,0_12px_24px_rgba(113,47,255,0.4)]
              active:shadow-[0_2px_0_0_#1a0545,0_4px_8px_rgba(113,47,255,0.3)]
              active:translate-y-1
              transition-all duration-150 ease-out"
            style={{ willChange: "transform" }}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Download CV
              <AnimatedDownloadIcon />
            </span>
          </a>
        </motion.div>
      </div>

      {/* Image Section - Hidden on mobile */}
      <motion.div
        variants={slideInFromRight(0.5)}
        className="flex w-full lg:w-auto h-full justify-center items-center lg:self-center"
        style={{ willChange: "transform, opacity" }}
      >
        <motion.div
          initial={{ opacity: 0.8 }}
          whileHover={{ scale: 1.05, opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          style={{ willChange: "transform, opacity" }}
          className="relative"
        >
          <Image
            src="/myphoto.png"
            alt="Karim Ayman - BIM Modeler & Technical Office Draftsman"
            height={750}
            width={750}
            draggable={false}
            priority
            suppressHydrationWarning
            className="box select-none w-[220px] sm:w-[280px] lg:w-[400px] h-auto object-bottom border-4 border-[#7042f88b] rounded-full"
            style={{ transform: "translateZ(0)" }}
          />
          <motion.div
            className="absolute inset-0 border-4 border-purple-500/50 rounded-full pointer-events-none"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            style={{ transform: "translateZ(0)" }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
});
HeroContent.displayName = "HeroContent";
