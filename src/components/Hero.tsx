"use client";
import { motion } from "framer-motion";
import { resumeData } from "@/data/resume";
import { ArrowDown } from "lucide-react";
import { Particles } from "@/components/ui/Particles";

export const Hero = () => {
    return (
        <section className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-background">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
            <div className="absolute inset-0 flex items-center justify-center bg-background [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,transparent_20%,black)] pointer-events-none" />

            {/* Particles Effect */}
            <Particles count={70} />

            <div className="z-10 text-center px-4 max-w-5xl mx-auto">
                {/* <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="inline-block px-3 py-1 mb-4 border border-white/10 rounded-full bg-white/5 backdrop-blur-sm"
                >
                    <span className="text-sm font-medium text-primary tracking-wide">
                        Portfolio 2025
                    </span>
                </motion.div> */}

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-6xl md:text-9xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white via-white/80 to-white/20 pb-4"
                >
                    {resumeData.name}
                </motion.h1>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-2xl md:text-4xl font-light text-muted-foreground mt-2"
                >
                    {resumeData.role}
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="mt-6 text-lg md:text-xl text-muted-foreground/80 max-w-2xl mx-auto leading-relaxed"
                >
                    {resumeData.tagline}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="mt-10 flex flex-col md:flex-row gap-4 justify-center items-center"
                >
                    <button className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors shadow-[0_0_20px_-5px_var(--color-primary)]">
                        View Projects
                    </button>
                    <button className="px-8 py-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors font-medium backdrop-blur-sm">
                        Contact Me
                    </button>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden md:block"
            >
                <ArrowDown className="w-6 h-6 animate-bounce text-muted-foreground/50" />
            </motion.div>
        </section>
    );
};
