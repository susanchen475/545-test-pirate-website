/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Anchor, Ship, Skull, Map, Compass, Waves } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e0e0e0] font-sans selection:bg-amber-500 selection:text-black">
      {/* Hero Section */}
      <header className="relative h-screen flex flex-col items-center justify-center overflow-hidden border-b border-amber-900/30">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#1a1a1a,transparent)]" />
          <Waves className="absolute bottom-0 left-0 w-full h-24 text-amber-900/20 animate-pulse" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10 text-center px-4"
        >
          <div className="flex justify-center mb-6">
            <Skull className="w-16 h-16 text-amber-500" />
          </div>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 text-amber-500 uppercase">
            Pirate's Cove
          </h1>
          <p className="text-xl md:text-2xl font-light text-amber-200/70 max-w-2xl mx-auto italic">
            "Where the rum never runs out and the treasure is always buried deep."
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-12 px-8 py-4 bg-amber-600 hover:bg-amber-500 text-black font-bold rounded-full transition-colors flex items-center gap-2 mx-auto"
          >
            <Anchor className="w-5 h-5" />
            Join the Crew
          </motion.button>
        </motion.div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <div className="w-1 h-12 bg-gradient-to-b from-amber-500 to-transparent rounded-full" />
        </div>
      </header>

      {/* Features Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <FeatureCard 
            icon={<Ship className="w-8 h-8" />}
            title="Sturdy Vessels"
            description="Our fleet is built to withstand the fiercest storms of the Seven Seas."
          />
          <FeatureCard 
            icon={<Map className="w-8 h-8" />}
            title="Hidden Maps"
            description="Access to the most secret charts and treasure locations known to man."
          />
          <FeatureCard 
            icon={<Compass className="w-8 h-8" />}
            title="True North"
            description="Never lose your way with our enchanted navigation tools."
          />
        </div>
      </section>

      {/* Quote Section */}
      <section className="bg-amber-950/20 py-24 border-y border-amber-900/30">
        <div className="max-w-4xl mx-auto text-center px-4">
          <blockquote className="text-3xl md:text-4xl font-serif italic text-amber-100/90 leading-relaxed">
            "The sea is a cruel mistress, but she's the only one who truly knows what it means to be free."
          </blockquote>
          <cite className="block mt-8 text-amber-500 font-bold not-italic tracking-widest uppercase text-sm">
            — Captain Blackbeard
          </cite>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-amber-900/20 text-center opacity-50 text-sm">
        <p>&copy; 1726 Pirate's Cove. All rights reserved. No parley accepted.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="p-8 border border-amber-900/20 bg-amber-900/5 rounded-2xl hover:bg-amber-900/10 transition-colors"
    >
      <div className="text-amber-500 mb-6">{icon}</div>
      <h3 className="text-2xl font-bold mb-4 text-amber-100">{title}</h3>
      <p className="text-amber-200/60 leading-relaxed">{description}</p>
    </motion.div>
  );
}

