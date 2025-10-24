import { motion } from "framer-motion";
import { FaGlassCheers } from "react-icons/fa";

export default function Hero() {
    return (
        <section className="relative h-screen flex flex-col justify-center items-center text-center overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-40">
                {/* background will be the animated 3D from AnimatedBackground */}
            </div>

            <motion.div
                className="relative z-10"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2 }}
            >
                <FaGlassCheers className="text-[80px] mx-auto mb-4 text-[var(--secondary)] drop-shadow-lg" />
                <h1 className="text-5xl md:text-6xl font-bold mb-4 text-[var(--primary)]">
                    Elevate Your Celebration
                </h1>
                <p className="text-lg md:text-xl text-[var(--text-muted)] mb-8">
                    Premium Event & Party Management for Hotels and Bars
                </p>
                <button className="px-8 py-3 rounded-full text-lg font-semibold text-[var(--background-dark)] bg-[var(--secondary)] hover:bg-[var(--primary)] hover:text-white transition-all duration-300 shadow-lg">
                    Get Started
                </button>
            </motion.div>
        </section>
    );
}
