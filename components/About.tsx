"use client";

import { motion } from "framer-motion";
import { Code2, Database, Layout, Smartphone, Terminal, Briefcase } from "lucide-react";

const skills = [
  { name: "C#", category: "Language" },
  { name: ".NET Framework 4.8", category: "Framework" },
  { name: "ASP.NET Web API", category: "Framework" },
  { name: "Entity Framework", category: "ORM" },
  { name: "ADO.NET", category: "ORM" },
  { name: "SQL Server", category: "Database" },
  { name: "React.js", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "React Native", category: "Mobile" },
  { name: "Selenium", category: "Testing" },
  { name: "Crystal Reports", category: "Reporting" },
  { name: "RDLC Reports", category: "Reporting" },
  { name: "ERP Development", category: "Domain" },
  { name: "REST APIs", category: "Concepts" },
  { name: "Claude Code", category: "Tools" },
  { name: "Gemini AI", category: "Tools" },
];

export function About() {
  return (
    <section id="about" className="py-24 bg-zinc-50 dark:bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-zinc-900 dark:text-white">About Me</h2>
          <div className="w-20 h-1.5 bg-blue-600 rounded-full mb-8"></div>
          <p className="max-w-3xl text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed">
            I am a dedicated Software Developer based in Kolhapur, Maharashtra, with a strong background in building ERP solutions for the hospitality industry. I enjoy solving complex problems and creating efficient, user-friendly applications that drive business growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-white">My Journey</h3>
            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
              My professional journey began at RN Softwares and Consultors, where I specialized in ERP development. I've had the opportunity to work on diverse projects ranging from Point of Sale systems to Cloud-based Property Management platforms.
            </p>
            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
              I'm passionate about the .NET ecosystem but also love exploring modern frontend technologies like React and Next.js. My goal is to bridge the gap between robust backend systems and intuitive user interfaces.
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-zinc-100 dark:border-zinc-800">
                <Briefcase className="text-blue-600 mb-2" size={24} />
                <h4 className="font-bold text-zinc-900 dark:text-white">2+ Years</h4>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">Experience</p>
              </div>
              <div className="p-4 bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-zinc-100 dark:border-zinc-800">
                <Terminal className="text-blue-600 mb-2" size={24} />
                <h4 className="font-bold text-zinc-900 dark:text-white">10+ Projects</h4>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">Completed</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-zinc-900 dark:text-white">Technical Skills</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill.name}
                  className="px-4 py-2 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 rounded-lg text-sm font-medium border border-zinc-200 dark:border-zinc-800 hover:border-blue-500 dark:hover:border-blue-500 transition-colors shadow-sm"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
