import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFlipped(prev => !prev);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus('Sending...');
    const res = await fetch('https://formspree.io/f/mqalzoqk', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      setStatus('✅ Message sent!');
      setFormData({ name: '', email: '', message: '' });
    } else {
      setStatus('❌ Failed to send. Try again.');
    }
  };

  return (
    <section id="contact" className="py-24 px-6 bg-accent text-white">
      {/* Add raw CSS for flip animation */}
      <style>{`
        .flip-card {
          perspective: 1000px;
        }
        .flip-inner {
          transition: transform 1s;
          transform-style: preserve-3d;
        }
        .flipped {
          transform: rotateY(180deg);
        }
        .flip-front, .flip-back {
          backface-visibility: hidden;
        }
        .flip-back {
          transform: rotateY(180deg);
        }
      `}</style>

      <motion.h2
        className="text-3xl md:text-4xl font-bold mb-12 text-yellow-400 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        Contact Me
      </motion.h2>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* Left: Flip Card */}
        <motion.div
          className="flex-1 w-full flip-card relative h-96"
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className={`w-full h-full flip-inner ${flipped ? 'flipped' : ''}`}>
            <div className="absolute w-full h-full flip-front">
              <img
                src="/2.png"
                alt="Front"
                className="w-full h-full object-contain rounded-xl shadow-lg"
              />
            </div>
            <div className="absolute w-full h-full flip-back">
              <img
                src="/1.png"
                alt="Back"
                className="w-full h-full object-contain rounded-xl shadow-lg"
              />
            </div>
          </div>
        </motion.div>

        {/* Right: Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="flex-1 w-full flex flex-col gap-4 bg-highlight p-6 rounded-lg shadow-lg"
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            value={formData.name}
            onChange={handleChange}
            className="bg-gray-800 text-white p-3 rounded outline-none"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            value={formData.email}
            onChange={handleChange}
            className="bg-gray-800 text-white p-3 rounded outline-none"
          />
          <textarea
            name="message"
            rows="4"
            placeholder="Your Message"
            required
            value={formData.message}
            onChange={handleChange}
            className="bg-gray-800 text-white p-3 rounded outline-none resize-none"
          />
          <button
            type="submit"
            className="bg-yellow-500 text-black py-2 rounded hover:bg-yellow-400 transition"
          >
            Send Message
          </button>
          {status && <p className="text-sm text-white mt-2">{status}</p>}
        </motion.form>
      </div>
    </section>
  );
}
