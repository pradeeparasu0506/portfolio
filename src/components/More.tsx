"use client";
import React from "react";
import { BentoGrid, BentoGridItem } from "@/components/ui/BentoGrid";
import { resumeData } from "@/data/resume";
import { Container } from "@/components/ui/Container";
import { GraduationCap, Award, Heart, BookOpen, Code, Cpu } from "lucide-react";

export const More = () => {
    // Flatten the data for the grid or map it intelligently
    // For this design, I'll create specific cards based on the resume data 'more' section.

    // We expect the structure:
    // more: [ { category: 'Education', items: [...] }, ... ]

    const education = resumeData.more?.find(m => m.category === "Education");
    const certifications = resumeData.more?.find(m => m.category === "Certifications");
    const interests = resumeData.more?.find(m => m.category === "Interests");

    const items = [
        {
            title: "Education",
            description: (
                <div className="flex flex-col gap-2 mt-2">
                    {education?.items.map((item, i) => (
                        <div key={i} className="text-sm text-muted-foreground">
                            <span className="block font-medium text-foreground">{item.title}</span>
                            <span className="block text-xs">{item.subtitle} ({item.year})</span>
                        </div>
                    ))}
                </div>
            ),
            header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-200 dark:from-neutral-900 dark:to-neutral-800 to-neutral-100 items-center justify-center"><GraduationCap className="h-10 w-10 text-neutral-500" /></div>,
            icon: <BookOpen className="h-4 w-4 text-neutral-500" />,
            className: "md:col-span-1",
        },
        {
            title: "Certifications",
            description: (
                <div className="flex flex-col gap-2 mt-2">
                    {certifications?.items.map((item, i) => (
                        <div key={i} className="text-sm text-muted-foreground">
                            <span className="block font-medium text-foreground">{item.title}</span>
                            <span className="block text-xs">{item.subtitle}</span>
                        </div>
                    ))}
                </div>
            ),
            header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-blue-500/20 to-teal-500/20 items-center justify-center"><Award className="h-10 w-10 text-blue-400" /></div>,
            icon: <Award className="h-4 w-4 text-neutral-500" />,
            className: "md:col-span-1",
        },
        {
            title: "Interests & Hobbies",
            description: (
                <div className="flex flex-col gap-2 mt-2">
                    {interests?.items.map((item, i) => (
                        <div key={i} className="text-sm text-muted-foreground">
                            <span className="block font-medium text-foreground">{item.title}</span>
                            <span className="block text-xs">{item.subtitle}</span>
                        </div>
                    ))}
                </div>
            ),
            header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-pink-500/20 to-rose-500/20 items-center justify-center"><Heart className="h-10 w-10 text-pink-400" /></div>,
            icon: <Heart className="h-4 w-4 text-neutral-500" />,
            className: "md:col-span-1",
        },
        {
            title: "Tech Stack",
            description: (
                <div className="flex flex-wrap gap-2 mt-2">
                    {resumeData.skills.slice(0, 8).map((skill, i) => (
                        <span key={i} className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-xs text-muted-foreground">
                            {skill}
                        </span>
                    ))}
                    <span className="text-xs text-muted-foreground self-center">+ more</span>
                </div>
            ),
            header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-500/20 items-center justify-center"><Code className="h-10 w-10 text-violet-400" /></div>,
            icon: <Code className="h-4 w-4 text-neutral-500" />,
            className: "md:col-span-2",
        },
        {
            title: "Current Focus",
            description: "Deeply investigating Autonomous Agents and Multi-Agent Systems for enterprise automation.",
            header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-orange-500/20 to-yellow-500/20 items-center justify-center"><Cpu className="h-10 w-10 text-orange-400" /></div>,
            icon: <Cpu className="h-4 w-4 text-neutral-500" />,
            className: "md:col-span-1",
        },
    ];

    return (
        <section className="py-20 bg-background relative" id="more">
            <Container>
                <div className="mb-10">
                    <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50 mb-4">
                        More About Me
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        A glimpse into my qualifications, interests, and what drives me.
                    </p>
                </div>
                <BentoGrid className="max-w-4xl mx-auto">
                    {items.map((item, i) => (
                        <BentoGridItem
                            key={i}
                            title={item.title}
                            description={item.description}
                            header={item.header}
                            icon={item.icon}
                            className={item.className}
                        />
                    ))}
                </BentoGrid>
            </Container>
        </section>
    );
};
