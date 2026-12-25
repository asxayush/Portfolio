import { motion } from "motion/react";

const skills = {
  Languages: ["TypeScript", "JavaScript", "Java"],
  Frontend: ["React", "Next.js", "Tailwind CSS"],
  Backend: ["Node.js", "Express", "REST APIs"],
  AI: ["LangChain", "LangGraph"],
  Database: ["MongoDB", "PostgreSQL", "Redis"],
  "Tools & Cloud": ["Git", "GitHub", "Docker", "Postman", "AWS"],
};

const learning = ["CI/CD", "System Design"];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl scroll-mt-16 px-4 pt-8 pb-20 text-[#E4E4E7]">
      <h2 className="mb-8 text-2xl font-semibold">Skills</h2>

      <div className="grid gap-4 md:grid-cols-2">
        {Object.entries(skills).map(([category, items], i) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="rounded-xl border border-[#2E2E33] bg-[#1C1C1F] p-5"
          >
            <h3 className="mb-3 text-sm font-medium text-[#7AA2F7]">{category}</h3>
            <ul className="flex flex-wrap gap-2">
              {items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-[#2E2E33] px-3 py-1 text-sm transition-colors hover:border-[#7AA2F7]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

    </section>
  );
}