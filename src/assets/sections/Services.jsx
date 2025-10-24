import { motion } from "framer-motion";
import { FaMusic, FaCocktail, FaHotel, FaLightbulb } from "react-icons/fa";

const services = [
    {
        icon: <FaHotel />,
        title: "Hotel Events & Conferences",
        desc: "From glamorous corporate gatherings to private luxury dinners, we curate every element — ambiance, décor, lighting, and coordination — with precision and class.",
    },
    {
        icon: <FaCocktail />,
        title: "Bar & Nightlife Experiences",
        desc: "We transform bars into electric experiences — themed parties, celebrity nights, and signature cocktail fests designed to make headlines.",
    },
    {
        icon: <FaMusic />,
        title: "Music, Light & Entertainment",
        desc: "Our DJ networks, live performers, and lighting engineers create unforgettable vibes that keep guests talking long after the party ends.",
    },
    {
        icon: <FaLightbulb />,
        title: "Concept & Brand Launches",
        desc: "Launch your product or brand with immersive events that blend creativity, luxury, and unforgettable storytelling.",
    },
];

export default function Services() {
    return (
        <section className="relative py-24 overflow-hidden bg-[var(--background-dark)] text-center">
            <motion.h2
                className="text-5xl font-extrabold mb-14 text-[var(--secondary)] drop-shadow-lg"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                Our Expertise
            </motion.h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 px-6 md:px-20">
                {services.map((s, i) => (
                    <motion.div
                        key={i}
                        className="p-8 rounded-3xl bg-[rgba(255,255,255,0.05)] border border-[var(--secondary)] shadow-[0_0_20px_rgba(255,180,0,0.15)] hover:shadow-[0_0_40px_rgba(255,180,0,0.3)] hover:scale-105 transition-all duration-500"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.2 }}
                    >
                        <div className="text-[60px] text-[var(--primary)] mb-5 drop-shadow-[0_0_10px_var(--primary)]">
                            {s.icon}
                        </div>
                        <h3 className="text-2xl font-semibold mb-3 text-white">{s.title}</h3>
                        <p className="text-[var(--text-muted)] leading-relaxed">{s.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
