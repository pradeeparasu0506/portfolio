"use client";
import { motion } from "framer-motion";
import { resumeData } from "@/data/resume";
import { Container } from "@/components/ui/Container";

export const Contact = () => {
    return (
        <section className="py-24 bg-background relative overflow-hidden" id="contact">
            <div className="absolute inset-0 bg-primary/5 [mask-image:linear-gradient(to_top,transparent_20%,black)] pointer-events-none" />

            <Container className="relative z-10 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40 mb-8"
                >
                    Let's Work Together
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12"
                >
                    Interested in building something amazing? Reach out and let's bring your ideas to life.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    <a
                        href={`mailto:${resumeData.contact.email}`}
                        className="inline-flex h-12 items-center justify-center rounded-full bg-white px-8 text-sm font-medium text-black transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                    >
                        Say Hello
                    </a>

                    <div className="mt-8 flex justify-center gap-6">
                        {[
                            { name: "GitHub", url: resumeData.contact.github },
                            { name: "LinkedIn", url: resumeData.contact.linkedin },
                        ].map((social, i) => (
                            <a
                                key={i}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-white transition-colors border-b border-transparent hover:border-white/50 pb-1"
                            >
                                {social.name}
                            </a>
                        ))}
                    </div>
                </motion.div>
            </Container>
        </section>
    );
};
