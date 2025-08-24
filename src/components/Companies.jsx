import React from 'react';

const companies = [
  {
    name: 'Next Bigg Tech',
    logo: './NBT.jpeg',
    link: 'https://www.linkedin.com/company/nbt-by-aj/posts/?feedView=all'
  },
  {
    name: 'PRAGAMENT TECH SOLUTIONS',
    logo: './pragament_logo.jpeg',
    link: 'https://www.linkedin.com/company/pragament/'
  },
  {
    name: 'FOXAISR',
    logo: './foxaisr_logo.jpeg',
    link: 'https://www.linkedin.com/company/foxaisr/'
  },
  {
    name: 'IIT Madras',
    logo: './IIT_Madras_Logo.svg.png',
    link: 'https://www.linkedin.com/school/reachiitm/'
  },
  {
    name: 'ADM Education & Welfare Society',
    logo: './ADM.jpeg',
    link: 'https://www.linkedin.com/company/adm-education-welfare-society/'
  },
  {
    name: 'YBI Foundation',
    logo: './ybi.jpg',
    link: 'https://www.linkedin.com/company/ybi-foundation/'
  },
  {
    name: 'Bharat Intern',
    logo: './BI.png',
    link: ''
  }
];

export default function Companies() {
  return (
    <>
      <style>
        {`
          @keyframes scroll-loop {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .scroll-loop {
            animation: scroll-loop 40s linear infinite;
          }
        `}
      </style>

      <section id="companies" className="bg-primary py-20 px-6 text-center overflow-hidden">
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-10">
          Companies I’ve Worked With
        </h2>

        <div className="relative w-full overflow-hidden">
          <div className="flex gap-12 whitespace-nowrap scroll-loop w-max">
            {[...companies, ...companies].map((company, idx) => (
              <a
                key={idx}
                href={company.link}
                target="_blank"
                rel="noreferrer"
                className="flex justify-center items-center min-w-[200px] bg-accent p-4 rounded-lg shadow-md hover:shadow-yellow-400 transition"
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  className="h-16 max-w-[180px] object-contain grayscale hover:grayscale-0 transition duration-300"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
