import React from 'react';
import { FaGithub, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { Link } from 'react-scroll';

export default function Footer() {
  return (
    <footer className="bg-black/60 backdrop-blur-md py-6 px-4 border-t border-gray-800 text-center">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Logo on the Left */}
        <img src="/three.png" alt="HARU Logo" className="h-24" />

        {/* Center: Social Icons */}
        <div className="flex justify-center gap-6 text-xl text-white">
          <a
            href="https://github.com/Sahil-Prasad27"
            className="hover:text-yellow-500 transition"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/sahil-prasad27/"
            className="hover:text-blue-500 transition"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://www.youtube.com/channel/UCjEFI9LG4R70PvZ-6fZ48_w"
            className="hover:text-red-500 transition"
            target="_blank"
            rel="noreferrer"
          >
            <FaYoutube />
          </a>
          <a
            href="https://leetcode.com/u/J3KPV7YMoC/"
            className="hover:text-orange-500 transition"
            target="_blank"
            rel="noreferrer"
          >
            <SiLeetcode />
          </a>
        </div>

        {/* Right: Go to Top Button */}
        <Link
          to="hero"
          smooth={true}
          duration={500}
          className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-300 transition font-semibold cursor-pointer"
        >
          Go to Top
        </Link>
      </div>

      {/* Copyright */}
      <p className="text-gray-400 text-sm mt-4 ">
      {new Date().getFullYear()}  Sahil Prasad
      </p>
    </footer>
  );
}
