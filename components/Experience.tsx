"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    company: "RN Softwares and Consultors",
    role: "Jr. ERP Software Developer",
    duration: "Oct 2023 - Apr 2026",
    type: "Full-time, On-site, Kolhapur",
    description: [
      "Developed and maintained ERP solutions for the hospitality industry including Point of Sale, Property Management, Banquet Management, and Inventory systems.",
      "Worked with C# Windows Forms and SQL Server for desktop applications.",
      "Contributed to a cloud-based hotel management platform using C# Web API and Next.js.",
      "Integrated complex features like restaurant bill transfer to guest room accounts and automated accounting workflows."
    ]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-white dark:bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-zinc-900 dark:text-white">Work Experience</h2>
          <div className="w-20 h-1.5 bg-blue-600 rounded-full mb-8"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative pl-8 pb-12 last:pb-0 border-l-2 border-zinc-200 dark:border-zinc-800"
            >
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-blue-600 ring-4 ring-blue-100 dark:ring-blue-900/30"></div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                <div>
                  <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">{exp.role}</h3>
                  <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-medium">
                    <Briefcase size={16} />
                    <span>{exp.company}</span>
                  </div>
                </div>
                <div className="text-sm font-medium px-3 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-full text-zinc-600 dark:text-zinc-300 w-fit">
                  {exp.duration}
                </div>
              </div>

              <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">{exp.type}</p>

              <ul className="space-y-3">
                {exp.description.map((item, i) => (
                  <li key={i} className="text-zinc-600 dark:text-zinc-300 leading-relaxed flex items-start gap-2">
                    <span className="min-w-[6px] h-[6px] rounded-full bg-blue-600 mt-2.5"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
