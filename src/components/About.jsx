import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="bg-accent py-24 px-6">
      <motion.h2
        className="text-3xl md:text-4xl font-bold mb-12 text-center text-yellow-400"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        About Me
      </motion.h2>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-center justify-between">
        {/* 👉 Left Text */}
        <motion.div
          className="flex-1 text-gray-300 text-justify text-lg leading-relaxed"
          initial={{ x: -40, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          <p>
  I'm a self-taught full-stack developer and Computer Science student at NIT Sikkim with a passion for crafting clean and responsive web applications. I specialize in React, Tailwind CSS, JavaScript, and SQL, with backend experience using Node.js, Express, and PHP. I’ve also worked with databases like PostgreSQL, MongoDB and tools like Git, XAMPP, and VS Code. My technical foundation includes DSA, DBMS, Operating Systems, OOPs, and Computer Networks. In addition, I’m actively exploring AI/ML using Python along with libraries such as Pandas, NumPy, and Matplotlib. I enjoy solving real-world problems and constantly push myself to learn and build better, scalable digital solutions.
</p>

        </motion.div>

        {/* 👉 Right 3D Model with BG text */}
        <motion.div
          className="flex-1 relative h-[400px] w-full flex justify-center items-center"
          initial={{ x: 40, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          {/* Background text */}
          <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
            <h3 className="text-2xl md:text-4xl font-bold text-yellow-500 opacity-10 select-none">
              Click Me & Rotate Me
            </h3>
          </div>

          {/* 3D Model */}
          <model-viewer
            src="/haru-logo.glb"
            alt="HARU 3D Logo"
            auto-rotate
            camera-controls
            interaction-prompt="none"
            style={{ width: '100%', height: '100%' }}
          />
        </motion.div>
      </div>
    </section>
  );
}
