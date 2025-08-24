import React from 'react';

const internships = [
  {
    company: 'Next Bigg Tech',
    role: 'SDE',
    type: 'Internship',
    duration: 'Jun 2025 – Present',
    img: './NBT.jpeg',
    link: ''
  },
  {
    company: 'PRAGAMENT TECH SOLUTIONS PRIVATE LIMITED',
    role: 'Python Developer',
    type: 'Internship',
    duration: 'Apr 2025 – Present',
    img: 'pragament_logo.jpeg',
    link: ''
  },
  {
    company: 'FOXAISR',
    role: 'Software Development Intern',
    type: 'Internship',
    duration: 'Jan 2025 – Feb 2025',
    img: './foxaisr_logo.jpeg',
    link: 'https://drive.google.com/file/d/1hTR_I-KfGACmm94hOA2mlbzHTXdafw7D/view'
  },
  {
    company: 'Indian Institute of Technology, Madras',
    role: 'Campus Ambassador',
    type: 'Internship',
    duration: 'Oct 2024 – Jan 2025',
    img: './IIT_Madras_Logo.svg.png',
    link: 'https://drive.google.com/file/d/1nye71prMfqxtayIvWfSziux5_c1-tFaR/view'
  },
  {
    company: 'ADM Education & Welfare Society',
    role: 'Head of HR',
    type: 'Internship',
    duration: 'May 2024 – Jun 2024',
    img: './ADM.jpeg',
    link: 'https://drive.google.com/file/d/1qVdAp2zOG1bVBWgOSuNgTsitVFyk5WO0/view'
  },
  {
    company: 'YBI Foundation',
    role: 'Python Engineer',
    type: 'Internship',
    duration: 'Mar 2024 – Apr 2024',
    img: './ybi.jpg',
    link: 'https://drive.google.com/file/d/1V4uKwX4Pzkl5lnXKBSYiy-WiHVXSGBqT/view'
  }
];

export default function Internship() {
  return (
    <>
      <style>
        {`
          @keyframes scroll-loop {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .scroll-loop {
            animation: scroll-loop 30s linear infinite;
          }
        `}
      </style>

      <section id="internships" className="bg-accent py-20 px-6 text-center overflow-hidden">
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-10">Internships</h2>

        <div className="relative w-full overflow-hidden">
          <div className="flex gap-8 whitespace-nowrap scroll-loop w-max">
            {[...internships, ...internships].map((intern, idx) => (
              <a
                key={idx}
                href={intern.link}
                target="_blank"
                rel="noreferrer"
                className="min-w-[300px] max-w-sm bg-primary rounded-xl shadow hover:shadow-yellow-400 transition duration-300 text-left"
              >
                <img
                  src={intern.img}
                  alt={intern.company}
                  className="w-full h-48 object-contain object-center bg-white rounded-t-xl p-4"
                />
                <div className="p-4">
                  <h3 className="text-white font-semibold">{intern.role}</h3>
                  <p className="text-sm text-gray-300">{intern.company}</p>
                  <p className="text-sm text-gray-400">{intern.type}</p>
                  <p className="text-sm text-gray-400 mb-2">{intern.duration}</p>
                  <span className="text-yellow-400 hover:underline text-sm">View Certificate →</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
