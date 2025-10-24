import { motion } from "framer-motion";

export default function About() {
    return (
        <section className="relative py-24 px-6 md:px-20 bg-gradient-to-r from-black via-[#110016] to-black">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
                <motion.img
                    src="/images/about-img.jpg"
                    alt="Event ambiance"
                    className="rounded-3xl shadow-[0_0_50px_rgba(255,0,127,0.2)]"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                />
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-5xl font-extrabold mb-6 text-[var(--secondary)]">
                        About SecretGarden Events
                    </h2>
                    <p className="text-lg text-[var(--text-muted)] leading-relaxed mb-6">
                        We’re more than event planners — we’re experience architects.
                        With a passion for design, sound, and human connection, SecretGarden
                        crafts immersive environments that blend luxury hospitality with
                        nightlife energy.
                    </p>
                    <p className="text-lg text-[var(--text-muted)]">
                        Whether it’s a high-end hotel gala, a private champagne soirée, or a
                        themed bar takeover, we ensure your vision shines — in every light.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
