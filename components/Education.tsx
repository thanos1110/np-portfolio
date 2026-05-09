"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const education = [
  {
    institution: "C-DAC Bangalore",
    degree: "PG-DAC (Post Graduate Diploma in Advanced Computing)",
    year: "2023",
    score: "63.75%",
    description: "Specialized in advanced computing concepts, software development methodologies, and full-stack technologies."
  },
  {
    institution: "B.Tech in Engineering",
    degree: "Bachelor of Technology",
    year: "2019-2022",
    score: "78.46% (8.32 CGPA)",
    description: "Foundational engineering education with a focus on technical problem-solving and software engineering principles."
  }
];

export function Education() {
  return (
    <section id="education" className="py-24 bg-white dark:bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-zinc-900 dark:text-white">Education</h2>
          <div className="w-20 h-1.5 bg-blue-600 rounded-full mb-8"></div>
        </div>

        <div className="max-w-4xl mx-auto space-y-12">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex gap-6 md:gap-10"
            >
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <GraduationCap size={24} />
                </div>
                <div className="w-0.5 h-full bg-zinc-200 dark:bg-zinc-800 mt-4"></div>
              </div>

              <div className="pb-12">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-2">
                  <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">{edu.institution}</h3>
                  <span className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 text-sm font-medium rounded-full">
                    {edu.year}
                  </span>
                </div>
                <p className="text-blue-600 dark:text-blue-400 font-medium text-lg mb-3">
                  {edu.degree}
                </p>
                <p className="text-zinc-500 dark:text-zinc-400 font-medium mb-4">Result: {edu.score}</p>
                <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-2xl">
                  {edu.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
