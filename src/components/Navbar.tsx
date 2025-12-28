"use client";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "More", href: "#more" },
    { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
    const { scrollY } = useScroll();
    const [visible, setVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    useMotionValueEvent(scrollY, "change", (current) => {
        if (typeof current === "number") {
            if (current > lastScrollY && current > 100) {
                setVisible(false);
            } else {
                setVisible(true);
            }
            setLastScrollY(current);
        }
    });

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: visible ? 0 : -100 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 inset-x-0 z-50 flex justify-center pt-6 pointer-events-none"
        >
            <nav className="pointer-events-auto flex items-center gap-6 px-8 py-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 shadow-lg">
                {navItems.map((item) => (
                    <a
                        key={item.name}
                        href={item.href}
                        className="text-sm font-medium text-white/70 hover:text-white transition-colors"
                    >
                        {item.name}
                    </a>
                ))}
            </nav>
        </motion.header>
    );
};
