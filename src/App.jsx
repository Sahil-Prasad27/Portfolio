import React from 'react';
import { motion } from 'framer-motion';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Certificate from './components/Certificate';
import Internship from './components/Internship';
import Companies from './components/Companies';

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 }
};

export default function App() {
  return (
    <>
      <Navbar />
      <main className="pt-20 bg-gray-900 text-white">
        <motion.section
          id="hero"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8 }}
        >
          <Hero />
        </motion.section>

        <motion.section
          id="about"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <About />
        </motion.section>

        <motion.section
          id="projects"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <Projects />
        </motion.section>

        <motion.section
          id="internships"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Internship />
        </motion.section>

        <motion.section
          id="certificates"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <Certificate />
        </motion.section>

        <motion.section
          id="companies"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Companies />
        </motion.section>

        <motion.section
          id="contact"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <Contact />
        </motion.section>
        <motion.section
  id="hero"
  variants={fadeInUp}
  initial="hidden"
  whileInView="visible"
  transition={{ duration: 0.8 }}
>
</motion.section>
<Footer />
      </main>
      
    </>
  );
}
