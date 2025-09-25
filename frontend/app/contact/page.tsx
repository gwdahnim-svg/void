"use client";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden text-white p-6">
      <section className="relative z-10 max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="p-8 md:p-12 backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10 glass-card liquid-radius"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-8">Contact Us</h1>
          
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
              <p className="text-slate-300">
                Have questions about Void AI? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold mb-2">Email</h3>
                <p className="text-slate-300">info@voidai.com</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">Location</h3>
                <p className="text-slate-300">Golaghat, Assam, India</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">Follow Us</h3>
                <div className="flex gap-4">
                  <a href="#" className="text-slate-300 hover:text-white transition-colors">Twitter</a>
                  <a href="#" className="text-slate-300 hover:text-white transition-colors">LinkedIn</a>
                  <a href="#" className="text-slate-300 hover:text-white transition-colors">GitHub</a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}