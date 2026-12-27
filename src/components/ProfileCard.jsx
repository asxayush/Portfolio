import { motion } from "motion/react";
import { FaGithub } from "react-icons/fa";

const projects = [
    {
        name: "x0",
        desc: "In Progress: A multi-agent AI platform with RAG",
        tech: ["LangChain", "RAG"],
        github: "https://github.com/asxayush/x0", // x0 ka repo link daalo
        live: "",
    },
    {
        name: "Marde IDE",
        desc: "In Progress: A collaborative online IDE for developers to code together in real-time.",
        tech: ["React"], // actual stack daalo
        github: "https://github.com/asxayush/Marde-IDE",
        live: "",
    },
];

export default function ProfileCard() {
    return (
        <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-full max-w-md rounded-xl border border-[#2E2E33] bg-[#1C1C1F] p-5 text-[#E4E4E7]"
        >
            <div className="mb-4 flex items-center justify-between">
                <h3 className="flex items-center gap-2 font-semibold">
                    <FaGithub className="h-6 w-6" aria-hidden="true" />
                    @asxayush
                </h3>
                <a href="https://github.com/asxayush" target="_blank" rel="noreferrer" className="text-sm text-[#7AA2F7] hover:underline">
                    View GitHub →
                </a>
            </div>

            <div className="space-y-3">
                {projects.map((p, i) => (
                    <motion.div
                        key={p.name}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 + i * 0.15 }}
                        className="rounded-lg border border-[#2E2E33] p-4 transition-colors hover:border-[#7AA2F7]"
                    >
                        <h4 className="font-medium">{p.name}</h4>
                        <p className="mt-1 text-sm text-[#A1A1AA]">{p.desc}</p>

                        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                            {p.tech.map((t) => (
                                <span key={t} className="rounded-full bg-[#27272A] px-2 py-1">{t}</span>
                            ))}
                            <span className="ml-auto flex gap-3 text-[#7AA2F7]">
                                <a href={p.github} target="_blank" rel="noreferrer" className="hover:underline">Code</a>
                                {p.live && (
                                    <a href={p.live} target="_blank" rel="noreferrer" className="hover:underline">Live</a>
                                )}
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}