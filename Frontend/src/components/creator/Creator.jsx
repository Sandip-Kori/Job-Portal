import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Code2, Briefcase, GraduationCap } from "lucide-react";
import Navbar from "../components_lite/Navbar";

export default function About() {
  const skills = [
    "Java",
    "Spring Boot",
    "React",
    "Node.js",
    "MySQL",
    "REST APIs",
  ];

  const projects = [
    {
      title: "Rent Ease",
      desc: "House rental platform with role-based access for landlords and tenants."
    },
    {
      title: "Job Portal",
      desc: "Full stack job portal with authentication, job listings and recruiter workflows."
    },
    {
      title: "API Practice Projects",
      desc: "REST integrations, authentication and backend experiments."
    }
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7 }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      <Navbar />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-5 py-2 rounded-full shadow bg-white text-sm font-medium mb-6"
          >
            About the Developer
          </motion.span>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Building modern
            <span className="text-red-500"> web applications </span>
            for real problems.
          </h1>

          <p className="text-lg text-slate-600 mb-8 leading-8">
            Hi, I'm Sandip Kori — MCA student and full stack developer focused on
            scalable backend systems and clean frontend experiences.
          </p>

          <div className="flex gap-4 flex-wrap">
            <a href="#" className="px-6 py-3 rounded-2xl shadow bg-red-500 text-white hover:scale-105 transition">
              View Projects
            </a>
            <a href="#contact" className="px-6 py-3 rounded-2xl shadow bg-white hover:scale-105 transition">
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="grid gap-6"
        >
          <motion.div
            whileHover={{ y: -8 }}
            className="p-8 bg-white rounded-3xl shadow-xl"
          >
            <Code2 className="mb-4" />
            <h3 className="text-2xl font-semibold mb-3">Developer Focus</h3>
            <p className="text-slate-600">
              Full stack development, APIs, authentication and scalable applications.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -8 }}
            className="p-8 bg-white rounded-3xl shadow-xl"
          >
            <Briefcase className="mb-4" />
            <h3 className="text-2xl font-semibold mb-3">Projects Built</h3>
            <p className="text-slate-600">
              Practical portfolio projects focused on real-world workflows.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Skills */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <motion.h2
          initial={{ opacity:0, y:30 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          className="text-4xl font-bold text-center mb-12"
        >
          Skills
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity:0, y:30 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale:1.04 }}
              className="bg-white rounded-3xl shadow-lg p-8 text-center font-semibold text-lg"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <motion.h2
          initial={{ opacity:0 }}
          whileInView={{ opacity:1 }}
          viewport={{ once:true }}
          className="text-4xl font-bold text-center mb-12"
        >
          Featured Projects
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, i)=>(
            <motion.div
              key={project.title}
              initial={{ opacity:0, y:50 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }}
              transition={{ delay:i*0.15 }}
              whileHover={{ y:-10 }}
              className="bg-white p-8 rounded-3xl shadow-xl"
            >
              <h3 className="text-2xl font-semibold mb-4">{project.title}</h3>
              <p className="text-slate-600 leading-7">{project.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity:0, y:30 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          className="bg-white rounded-3xl shadow-xl p-10"
        >
          <GraduationCap className="mb-4" />
          <h2 className="text-3xl font-bold mb-4">Education</h2>
          <p className="text-slate-600 text-lg">
            MCA — Thakur Institute of Management Studies, Mumbai
          </p>
        </motion.div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 text-center px-6">
        <motion.h2
          initial={{ opacity:0 }}
          whileInView={{ opacity:1 }}
          viewport={{ once:true }}
          className="text-4xl font-bold mb-8"
        >
          Let's Connect
        </motion.h2>

        <div className="flex justify-center gap-6 flex-wrap">
          <motion.a whileHover={{scale:1.1}} href="#" className="p-4 rounded-2xl shadow bg-white">
            <Github />
          </motion.a>
          <motion.a whileHover={{scale:1.1}} href="#" className="p-4 rounded-2xl shadow bg-white">
            <Linkedin />
          </motion.a>
          <motion.a whileHover={{scale:1.1}} href="#" className="p-4 rounded-2xl shadow bg-white">
            <Mail />
          </motion.a>
        </div>
      </section>
    </div>
  );
}


