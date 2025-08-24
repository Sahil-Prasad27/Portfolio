import React from 'react';
import { Link } from 'react-scroll';

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'internships', label: 'Internships' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'companies', label: 'Companies' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-accent/60 backdrop-blur-md text-white shadow-md">
      <nav className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <img src="/three.png" alt="HARU" className="h-20 animate-pulse" />

        {/* Navigation Links */}
        <ul className="hidden md:flex gap-6">
          {navLinks.map((link) => (
            <li key={link.id}>
              <Link
                to={link.id}
                smooth={true}
                duration={500}
                className="cursor-pointer hover:text-yellow-400 transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* ✅ Contact Me Button */}
        <div className="ml-4">
          <Link
            to="contact"
            smooth={true}
            duration={500}
            className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-300 transition font-semibold cursor-pointer"
          >
            Contact Me
          </Link>
        </div>
      </nav>
    </header>
  );
}
