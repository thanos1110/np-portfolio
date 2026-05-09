"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code2 } from "lucide-react";

const GithubIcon = ({ size = 24 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const projects = [
  {
    title: "Point of Sale (POS) System",
    description: "Full-featured POS for restaurants, cafes, and bars handling table reservations, KOTs, billing, and inventory management. Includes role-based access and integrated accounting modules.",
    tech: ["C#", "Windows Forms", "SQL Server", "ADO.NET"],
    highlights: ["Table Reservations", "Billing", "Inventory Management"]
  },
  {
    title: "Property Management System",
    description: "Comprehensive Hotel ERP for bookings, check-ins, check-outs, and room service. Features seamless restaurant bill transfer to guest room accounts and robust authentication.",
    tech: ["C#", "Windows Forms", "SQL Server", "Crystal Reports"],
    highlights: ["Bookings", "Room Service Billing", "Guest Accounts"]
  },
  {
    title: "Cloud Property Management",
    description: "Modern, browser-accessible hotel management platform. Developed with a RESTful Web API backend and a responsive Next.js frontend for distributed operations.",
    tech: ["C# Web API", "Next.js", "SQL Server", "Entity Framework"],
    highlights: ["Cloud-based", "REST API", "Responsive UI"]
  },
  {
    title: "Banquet Management System",
    description: "Specialized system for marriage halls and hotels to manage banquet bookings, proformas, and invoices with automated accounting and inventory workflows.",
    tech: ["C#", "WinForms", "SQL Server", "RDLC Reports"],
    highlights: ["Proformas & Invoices", "Automated Workflows"]
  },
  {
    title: "Beer Shop Management",
    description: "Billing and inventory software for retail and wholesale liquor shops. Features automated daily bill generation and real-time stock tracking.",
    tech: ["C#", "Windows Forms", "SQL Server"],
    highlights: ["Daily Sales Billing", "Stock Tracking"]
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-zinc-50 dark:bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-zinc-900 dark:text-white">Featured Projects</h2>
          <div className="w-20 h-1.5 bg-blue-600 rounded-full mb-8"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-zinc-900 rounded-2xl p-8 shadow-sm border border-zinc-100 dark:border-zinc-800 flex flex-col h-full"
            >
              <div className="mb-6 flex justify-between items-start">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
                  <Code2 size={24} />
                </div>
                <div className="flex gap-2">
                  <button className="text-zinc-400 hover:text-blue-600 transition-colors">
                    <GithubIcon size={20} />
                  </button>
                  <button className="text-zinc-400 hover:text-blue-600 transition-colors">
                    <ExternalLink size={20} />
                  </button>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-3 text-zinc-900 dark:text-white">{project.title}</h3>
              <p className="text-zinc-600 dark:text-zinc-300 text-sm mb-6 flex-grow leading-relaxed">
                {project.description}
              </p>

              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 rounded-full text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
