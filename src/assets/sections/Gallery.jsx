import { motion } from "framer-motion";

const images = [
    "/images/about-img.jpg",
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
];

export default function Gallery() {
    return (
        <section className="py-24 bg-[var(--background-dark)]">
            <motion.h2
                className="text-center text-5xl font-extrabold mb-14 text-[var(--secondary)] drop-shadow-lg"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                Gallery of Moments
            </motion.h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6 md:px-20">
                {images.map((src, i) => (
                    <motion.div
                        key={i}
                        className="relative overflow-hidden rounded-3xl shadow-lg group cursor-pointer"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: i * 0.15 }}
                    >
                        <img
                            src={src}
                            alt="Event"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-all duration-500" />
                        <div className="absolute bottom-5 left-5 text-[var(--secondary)] font-semibold text-lg">
                            Party Vibes ✨
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
