import { motion } from "framer-motion";

export default function Contact() {
    return (
        <section className="py-24 bg-black/50 text-center relative">
            <motion.h2
                className="text-5xl font-extrabold mb-10 text-[var(--secondary)] drop-shadow-[0_0_20px_var(--secondary)]"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
            >
                Let’s Create Magic Together
            </motion.h2>
            <p className="text-[var(--text-muted)] mb-10 max-w-2xl mx-auto">
                Tell us about your vision — and we’ll bring it to life with music,
                energy, and unforgettable moments.
            </p>

            <motion.form
                className="max-w-xl mx-auto flex flex-col gap-5"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <input
                    type="text"
                    placeholder="Your Name"
                    className="p-4 rounded-xl bg-[#111] text-white border border-gray-700 focus:border-[var(--secondary)] focus:outline-none"
                />
                <input
                    type="email"
                    placeholder="Email Address"
                    className="p-4 rounded-xl bg-[#111] text-white border border-gray-700 focus:border-[var(--secondary)] focus:outline-none"
                />
                <textarea
                    placeholder="Tell us about your event..."
                    rows="4"
                    className="p-4 rounded-xl bg-[#111] text-white border border-gray-700 focus:border-[var(--secondary)] focus:outline-none"
                ></textarea>
                <button className="px-8 py-3 rounded-full bg-[var(--secondary)] text-[var(--background-dark)] font-semibold hover:bg-[var(--primary)] hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(255,180,0,0.3)]">
                    Send Inquiry
                </button>
            </motion.form>
        </section>
    );
}
