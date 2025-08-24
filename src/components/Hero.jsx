import React, { useEffect, useState } from 'react';
import { FaGithub, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';

const names = ['Sahil Prasad', 'HARU'];

export default function Hero() {
  const [nameIndex, setNameIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setNameIndex((prev) => (prev + 1) % names.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative flex flex-col md:flex-row items-center justify-center min-h-screen w-full px-6 md:px-16 bg-primary text-white overflow-hidden">
      
      {/* Left Column */}
      <motion.div
        className="flex-1 flex flex-col items-start justify-center text-left space-y-6 z-10"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      >
        <h1 className="text-4xl md:text-6xl font-bold leading-tight h-20">
          Hi, I'm{' '}
          <span className="text-yellow-500 inline-block">
            <AnimatePresence mode="wait">
              <motion.span
                key={names[nameIndex]}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
                className="inline-block"
              >
                {names[nameIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>

        <motion.p
          className="text-lg md:text-2xl text-gray-300 max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          A passionate developer who loves building creative and interactive web experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <Link
            to="projects"
            smooth={true}
            duration={600}
            className="inline-block bg-yellow-500 text-black font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-yellow-400 transition-all cursor-pointer"
          >
            See My Projects ↓
          </Link>
        </motion.div>

        <motion.div
          className="flex gap-6 text-2xl mt-6"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          <a href="https://github.com/Sahil-Prasad27" target="_blank" className="hover:text-yellow-500 transition"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/sahil-prasad27/" target="_blank" className="hover:text-blue-500 transition"><FaLinkedin /></a>
          <a href="https://www.youtube.com/channel/UCjEFI9LG4R70PvZ-6fZ48_w" target="_blank" className="hover:text-red-500 transition"><FaYoutube /></a>
          <a href="https://leetcode.com/u/J3KPV7YMoC/" target="_blank" className="hover:text-orange-500 transition"><SiLeetcode /></a>
        </motion.div>
      </motion.div>

      {/* Right Column: Image with Gradient Circle Behind */}
      <motion.div
        className="flex-1 mt-12 md:mt-0 flex justify-center items-center relative z-10"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: 'easeInOut', delay: 0.3 }}
      >
        {/* Gradient Background Circle */}
        <div className="absolute w-[28rem] h-[28rem] rounded-full bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 opacity-30 blur-2xl z-0" />

        {/* Foreground Image */}
        <img
          src="/one.png"
          alt="Profile"
          className="relative z-10 w-[50rem] h-[28rem] object-contain"
        />
      </motion.div>
      
    </section>
  );
}
