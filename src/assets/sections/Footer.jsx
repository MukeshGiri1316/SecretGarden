import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="py-6 bg-[var(--background-dark)] text-center border-t border-gray-700">
            <div className="flex justify-center gap-6 text-2xl mb-3 text-[var(--secondary)]">
                <FaInstagram className="hover:text-[var(--primary)] transition-colors duration-300" />
                <FaFacebook className="hover:text-[var(--primary)] transition-colors duration-300" />
                <FaTwitter className="hover:text-[var(--primary)] transition-colors duration-300" />
            </div>
            <p className="text-sm text-[var(--text-muted)]">
                © 2025 SecretGarden Events. All Rights Reserved.
            </p>
        </footer>
    );
}
