import React from 'react';

const certificates = [
  {
    title: 'Python programing',
    provider: 'YBI Foundation',
    img: './YBI.png',
    link: 'https://drive.google.com/file/d/1V4uKwX4Pzkl5lnXKBSYiy-WiHVXSGBqT/view'
  },
  {
    title: 'Software Development',
    provider: 'Foxaisr',
    img: './FOX2025-70225887.png',
    link: 'https://drive.google.com/file/d/1hTR_I-KfGACmm94hOA2mlbzHTXdafw7D/view'
  },
  {
    title: 'Human Resource(HOD)',
    provider: 'ADM Society',
    img: './internshipadm.jpg',
    link: 'https://drive.google.com/file/d/1qVdAp2zOG1bVBWgOSuNgTsitVFyk5WO0/view'
  },
  {
    title: 'Software Engineering Job SIM',
    provider: 'Forage and Accenture',
    img: './ACC.jpg',
    link: 'https://drive.google.com/file/d/1hibYbW0RRPk6XqGbkObML-zKFRcE24dN/view'
  },
  {
    title: 'Web Developer',
    provider: 'Bharat Intern',
    img: './internship.png',
    link: 'https://drive.google.com/file/d/1s9tU15xKcf4uNADbkjbfpyfkXQtde5kv/view'
  },
  {
    title: 'JavaScript',
    provider: 'Udemy',
    img: './jS.jpg',
    link: 'https://drive.google.com/file/d/1VAtKrlOBfF4Qn0FtBLBZyOl5lRFIRXZNO/view'
  },
  {
    title: 'Git and Github',
    provider: 'Udemy',
    img: './git certi.jpg',
    link: 'https://drive.google.com/file/d/1TCSCBQXZUfzR6wNQlDUAA1WOOHpEp47J/view'
  },
  {
    title: 'React Js',
    provider: 'Udemy',
    img: './react1.jpg',
    link: 'https://drive.google.com/file/d/17imbGVopngP5B_cyaMAHlykRjy25ixze/view'
  },
  {
    title: 'PHP PDO',
    provider: 'Udemy',
    img: './phppdo.jpg',
    link: 'https://drive.google.com/file/d/122uYXrGDjW0bsXb3bw4SisF6gJ12xWAq/view'
  },
  {
    title: 'Tailwind CSS',
    provider: 'Udemy',
    img: './tailwindcss.jpg',
    link: 'https://drive.google.com/file/d/1vUq1Zk9PbZdxibg3BUWEVxpE8sqDf4Yj/view'
  },
  {
    title: 'Python',
    provider: 'Kaggle',
    img: './kaggle.png',
    link: 'https://drive.google.com/file/d/1kcZpqeRwubGLPfGML8lwOUK2WDDKyIiL/view'
  },
  {
    title: 'HTML And CSS',
    provider: 'Udemy',
    img: './htmlandcss.jpg',
    link: 'https://drive.google.com/file/d/1CEXXNUCGpRIn52l0fqQZ_d0VeRpx33oO/view'
  },
  {
    title: 'Leetcode',
    provider: 'Udemy',
    img: './leetcode.jpg',
    link: 'https://drive.google.com/file/d/10Eakp3yMVjdUe_QYf0oKvTZo39JpCuxm/view'
  },
  {
    title: 'Python PL',
    provider: 'Udemy',
    img: './python.jpg',
    link: 'https://drive.google.com/file/d/11gS62pHovMRhYqTCju4Bnsgy9trRep1A/view'
  },
  {
    title: 'Python Game',
    provider: 'Udemy',
    img: './pythongame.jpg',
    link: 'https://drive.google.com/file/d/1ox0OKbi7RrBm0x4DgkSZu88bC2lk80ai/view'
  },
  {
    title: 'Frontend',
    provider: 'Forage & Skyscanner',
    img: './Skyscanner_page-0001 (1).jpg',
    link: 'https://drive.google.com/file/d/1Q0UWNuhbwAOg08hP4CRz2xVHqwnZaoSs/view'
  },
  {
    title: 'Emotion Detection ML',
    provider: 'Udemy',
    img: './EDM project certificate.jpg',
    link: 'https://drive.google.com/file/d/1UPgPAO0gpOa50ySH0aknNfMQmwiY4hBA/view'
  },
];

export default function Certificate() {
  return (
    <>
      <style>
        {`
    @keyframes scrollLoop {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }

    .scroll-loop {
      animation: scrollLoop 40s linear infinite;
    }

    .scroll-loop:hover {
      animation-play-state: paused;
    }
  `}
      </style>

      <section id="certificates" className="bg-primary py-20 px-6 text-center overflow-hidden">
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-10">Certificates</h2>

        <div className="relative w-full overflow-hidden">
          <div className="flex scroll-loop gap-8 whitespace-nowrap w-max">
            {[...certificates, ...certificates].map((cert, idx) => (
              <a
                key={idx}
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                className="min-w-[300px] max-w-sm bg-accent rounded-xl shadow hover:shadow-yellow-400 transition duration-300 text-left"
              >
                <img
                  src={cert.img}
                  alt={cert.title}
                  className="w-full h-48 object-contain rounded-t-xl bg-white"
                />
                <div className="p-4">
                  <h3 className="text-white font-semibold">{cert.title}</h3>
                  <p className="text-sm text-gray-400 mb-2">By {cert.provider}</p>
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
