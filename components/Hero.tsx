"use client";

import { motion } from "framer-motion";
import { hero } from "@/lib/data";
import HelloGreeting from "./HelloGreeting";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center pt-24"
    >
      <HelloGreeting />
      
      <motion.div
        className="container-px relative z-20 mx-auto max-w-6xl"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.p variants={item} className="section-label mb-6">
          {hero.eyebrow}
        </motion.p>

      

        <motion.h1
          variants={item}
          className="font-display text-2xl font-semibold text-accent md:text-3xl"
        >
          {hero.headline1}
        </motion.h1>

        <motion.h2
          variants={item}
          className="mt-4 font-display text-hero font-semibold text-ink max-w-4xl"
        >
          {hero.headline2}
        </motion.h2>

        <motion.p
          variants={item}
          className="mt-8 max-w-xl text-base text-muted md:text-lg"
        >
          {hero.sub}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center gap-5"
        >
          <a
            href={hero.primaryCta.href}
            className="rounded-full bg-accent px-6 py-3 font-mono text-xs uppercase tracking-wide text-bg transition-opacity hover:opacity-90"
          >
            {hero.primaryCta.label}
          </a>
          <a
            href={hero.secondaryCta.href}
            className="font-mono text-xs uppercase tracking-wide text-muted transition-colors hover:text-ink"
          >
            {hero.secondaryCta.label}
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
