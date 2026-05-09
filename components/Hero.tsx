"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import React, { useEffect, useState } from "react";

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

const LinkedinIcon = ({ size = 24 }: { size?: number }) => (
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
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const roles = [".NET Developer", "ERP Software Developer", "Full Stack Enthusiast"];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleType = () => {
      const currentRole = roles[roleIndex];
      if (isDeleting) {
        setText(currentRole.substring(0, text.length - 1));
        setTypingSpeed(50);
      } else {
        setText(currentRole.substring(0, text.length + 1));
        setTypingSpeed(150);
      }

      if (!isDeleting && text === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setRoleIndex((roleIndex + 1) % roles.length);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex, typingSpeed]);

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.querySelector("#contact");
    if (element) {
      window.scrollTo({
        top: element.getBoundingClientRect().top + window.scrollY - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 bg-white dark:bg-[#0a0a0a]">
      <div className="container mx-auto px-6 grid md:grid-cols-1 gap-12 items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="w-32 h-32 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 mb-8 flex items-center justify-center text-white text-4xl font-bold"
          >
            NP
          </motion.div>
          
          <h2 className="text-blue-600 dark:text-blue-400 font-semibold tracking-wide uppercase mb-3">
            Available for Opportunities
          </h2>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-zinc-900 dark:text-white">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Niranjan Patil</span>
          </h1>
          
          <div className="h-12 mb-8">
            <p className="text-2xl md:text-3xl text-zinc-600 dark:text-zinc-300 font-medium">
              I am a <span className="text-zinc-900 dark:text-white border-r-2 border-blue-600 pr-1 animate-pulse">{text}</span>
            </p>
          </div>

          <p className="max-w-2xl mx-auto text-lg text-zinc-600 dark:text-zinc-300 mb-10 leading-relaxed">
            Specializing in .NET development and ERP solutions. I build scalable desktop and web applications with a focus on performance, security, and user experience.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={scrollToContact}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-all transform hover:scale-105 flex items-center gap-2"
            >
              Get in Touch <ArrowRight size={18} />
            </button>
            <a
              href="/Niranjan Patil 7666133386.pdf"
              download
              className="px-8 py-3 border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-900 rounded-full font-medium transition-all flex items-center gap-2"
            >
              Download CV <Download size={18} />
            </a>
          </div>

          <div className="flex items-center gap-6 mt-12">
            <a href="https://www.linkedin.com/in/niranjan-patil-228504228/" target="_blank" className="text-zinc-500 dark:text-zinc-400 hover:text-blue-600 transition-colors">
              <LinkedinIcon size={24} />
            </a>
            <a href="mailto:niranjanpatil268@gmail.com" className="text-zinc-500 dark:text-zinc-400 hover:text-blue-600 transition-colors">
              <Mail size={24} />
            </a>
            <a href="#" className="text-zinc-500 dark:text-zinc-400 hover:text-blue-600 transition-colors">
              <GithubIcon size={24} />
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-zinc-400">
        <div className="w-6 h-10 border-2 border-zinc-400 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-zinc-400 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
