export interface Project {
    title: string;
    description: string;
    technologies: string[];
    link?: string;
    github?: string;
    image?: string;
}

export interface Experience {
    company: string;
    role: string;
    period: string;
    description: string[];
}

export const resumeData = {
    name: "Pradeep Arasu",
    role: "AI-Powered Full Stack Developer",
    tagline: "Building AI-based applications and advanced tools to streamline workflows.",
    about: "I am an AI Engineer with 3.5+ years of experience focused on automation and intelligent system development. I hold a B.E in CSE from Anna University, Chennai. My expertise lies in building AI-powered web applications, integrating intelligent agents, and optimizing business workflows. I am passionate about harnessing AI to drive innovation and transform business operations.",
    avatar: "/photos/pradeep.webp",
    skills: [
        "AI Agents & Automation", "Python", "C++", "React", "Next.js", "Angular",
        "Unreal Engine", "AR/VR Development", "AI Web Development", "Data Processing"
    ],
    projects: [
        {
            title: "TMCMF",
            description: "A surgical planning system featuring AI-driven 3D scan processing to assist medical professionals.",
            technologies: ["AI", "3D Processing", "Medical Imaging"],
            link: "#",
            github: "#"
        },
        {
            title: "AI Internal Tools",
            description: "A suite of tools including a Chatbot UI, smart form prediction, and workflow automation systems.",
            technologies: ["AI Agents", "Automation", "NLP"],
            link: "#",
            github: "#"
        }
    ] as Project[],
    experience: [
        {
            company: "Twilight IT Solutions Pvt. Ltd",
            role: "Software Developer / AI Engineer",
            period: "May 2022 – Present",
            description: [
                "Designed and deployed AI agents to automate business workflows, cutting manual tasks by 40%.",
                "Built AI-powered web applications integrating machine learning models to enhance user experience.",
                "Developed and maintained scalable web applications with high performance and responsiveness.",
                "Implemented RESTful APIs and optimized databases for improved retrieval efficiency."
            ]
        }
    ] as Experience[],
    contact: {
        email: "pradeepmass1001@gmail.com",
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com"
    },
    more: [
        {
            category: "Education",
            items: [
                { title: "B.E in Computer Science", subtitle: "Anna University, Chennai", year: "Graduated" }
            ]
        },
        {
            category: "Certifications",
            items: [
                { title: "AWS Certified Cloud Practitioner", subtitle: "Amazon Web Services", year: "2023" },
                { title: "Meta Back-End Developer", subtitle: "Coursera", year: "2023" }
            ]
        },
        {
            category: "Interests",
            items: [
                { title: "Generative AI", subtitle: "Exploring LLMs & Agents", year: "Ongoing" },
                { title: "Game Dev", subtitle: "Unreal Engine & Unity", year: "Hobby" },
                { title: "Open Source", subtitle: "Contributing to AI tools", year: "Active" }
            ]
        }
    ]
};
