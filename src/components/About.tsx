"use client";
import { motion } from "framer-motion";
import { resumeData } from "@/data/resume";
import { Container } from "@/components/ui/Container";
import Image from "next/image";

import { Meteors } from "@/components/ui/Meteors";

export const About = () => {
    return (
        <section className="py-20 bg-background relative overflow-hidden" id="about">
            <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-blue-500/[0.05] to-teal-500/[0.05] pointer-events-none" />
            <Meteors number={20} />
            <Container>
                <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
                    {/* Text Content */}
                    <div className="flex-1 z-10">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50 mb-6"
                        >
                            Who I Am
                        </motion.h2>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-muted-foreground text-lg leading-relaxed space-y-4"
                        >
                            <p>{resumeData.about}</p>

                            <div className="pt-6">
                                <h3 className="text-xl font-semibold text-white mb-4">Experience</h3>
                                <div className="space-y-6">
                                    {resumeData.experience.map((exp, i) => (
                                        <div key={i} className="pl-4 border-l-2 border-white/10 relative">
                                            <span className="absolute -left-[5px] top-2 h-2 w-2 rounded-full bg-primary" />
                                            <h4 className="text-lg font-medium text-white">{exp.role}</h4>
                                            <p className="text-primary">{exp.company}</p>
                                            <span className="text-sm text-white/40 mb-2 block">{exp.period}</span>
                                            <ul className="list-disc pl-4 space-y-1">
                                                {exp.description.map((desc, j) => (
                                                    <li key={j} className="text-sm text-muted-foreground">{desc}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Visual/Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex-1 relative flex justify-center"
                    >
                        <div className="relative w-72 h-72 md:w-96 md:h-96">
                            <div className="absolute inset-0 border-2 border-white/10 rounded-full animate-[spin_10s_linear_infinite]" />
                            <div className="absolute inset-4 border-2 border-white/5 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/20 to-transparent blur-3xl opacity-50" />
                            <div className="absolute inset-6 rounded-full overflow-hidden border-2 border-white/10">
                                <Image
                                    src={resumeData.avatar}
                                    alt={resumeData.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
};
