import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { motion } from "framer-motion";
import { FaGlassCheers } from "react-icons/fa";

const navLinks = [
    { id: "hero", label: "Home" },
    { id: "services", label: "Services" },
    { id: "about", label: "About" },
    { id: "gallery", label: "Gallery" },
    { id: "testimonials", label: "Reviews" },
    { id: "contact", label: "Contact" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    // Change navbar style on scroll
    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 60);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <motion.nav
            className={`rounded-full w-2/3 fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500
        ${isScrolled ? "bg-[rgba(20,20,25,0.6)] backdrop-blur-xl shadow-[0_0_25px_rgba(255,180,0,0.2)]" : "bg-transparent"}`}
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
        >
            <div className="flex w-full items-center justify-between px-6 md:px-10 py-3 rounded-full border border-[rgba(255,255,255,0.15)] backdrop-blur-lg">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <FaGlassCheers className="text-[var(--secondary)] text-2xl drop-shadow-[0_0_6px_var(--secondary)]" />
                    <span className="font-semibold text-white tracking-wide text-lg">SecretGarden</span>
                </div>

                {/* Links */}
                <div className="hidden md:flex gap-8">
                    {navLinks.map((link, i) => (
                        <Link
                            key={i}
                            activeClass="active"
                            to={link.id}
                            spy={true}
                            smooth={true}
                            offset={-80}
                            duration={600}
                            className="relative cursor-pointer text-white hover:text-[var(--secondary)] font-medium text-sm uppercase tracking-wider transition-all duration-300"
                        >
                            {link.label}
                            <motion.span
                                layoutId="underline"
                                className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[var(--secondary)] transition-all group-hover:w-full"
                            ></motion.span>
                        </Link>
                    ))}
                </div>

                {/* Mobile Menu Placeholder */}
                <div className="md:hidden text-[var(--secondary)] text-2xl">
                    <FaGlassCheers />
                </div>
            </div>
        </motion.nav>
    );
}
