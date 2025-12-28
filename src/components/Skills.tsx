"use client";
import { motion } from "framer-motion";
import { resumeData } from "@/data/resume";
import { Container } from "@/components/ui/Container";

export const Skills = () => {
    return (
        <section className="py-20 bg-background relative overflow-hidden" id="skills">
            {/* Decorative */}
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-white/50 mb-4">
                        Technical Arsenal
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        The tools and technologies I use to build robust applications.
                    </p>
                </motion.div>

                <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-4xl mx-auto">
                    {resumeData.skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05, duration: 0.3 }}
                            whileHover={{ scale: 1.05, borderColor: "rgba(255,255,255,0.4)" }}
                            className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm cursor-default hover:bg-white/10 transition-all font-medium text-white/80"
                        >
                            {skill}
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
};
