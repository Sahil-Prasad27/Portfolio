import React from 'react';

const topProjects = [
  {
    title: 'Spam Message Classifier',
    desc: 'This is a Machine Learning-based web app built with Streamlit that classifies whether a given text message is Spam or Not Spam (Ham) using Natural Language Processing and an XGBoost classifier.',
    link: 'https://spamsahil.streamlit.app/',
    github: 'https://github.com/Sahil-Prasad27/Email_Spam',
    img: 'src/assets/spam.png'
  },
  {
    title: 'Image Enhancer',
    desc: 'An AI-powered tool that improves image quality, sharpness, and clarity automatically.',
    link: 'https://imageenhancersahil.netlify.app/',
    github: 'https://github.com/Sahil-Prasad27/Image-Enhancer',
    img: 'src/assets/imageen.png'
  }
];

const moreProjects = [
  {
    title: 'ChatBot',
    desc: 'Chatbot using Natural Language Processing (NLP).',
    link: '#',       // Add your deployed link if available
    github: 'https://github.com/Sahil-Prasad27/ChatBot',
    img: 'https://placehold.co/400x200/888/eee?text=ChatBot'
  },
  {
    title: 'Gradient Generator',
    desc: 'Generate CSS gradients using basic JS.',
    link: '#',
    github: 'https://github.com/Sahil-Prasad27/gradient-generator',
    img: 'src/assets/grad.png'
  },
  {
    title: 'AarogFIT Project',
    desc: 'Fitness website .',
    link: '#',
    github: 'https://github.com/Sahil-Prasad27/AarogFIT-Project1494',
    img: 'src/assets/AF.png'
  },
  {
    title: 'hand written digit predicttion',
    desc: 'Jupyter Notebook for AI/ML experiments.',
    link: '#',
    github: 'https://github.com/Sahil-Prasad27/AI-ML',
    img: 'https://placehold.co/400x200/77b/eee?text=AI-ML'
  },
  {
    title: 'Netflex Homepage Clone',
    desc: 'Homepage clone.',
    link: '#',
    github: 'https://github.com/Sahil-Prasad27/netflex_homepage',
    img: 'https://placehold.co/400x200/ccf/000?text=Netflex+Homepage'
  },
  {
    title: 'Expense Tracker',
    desc: 'Track expenses using PHP.',
    link: '#',
    github: 'https://github.com/Sahil-Prasad27/ExpenseTrack',
    img: 'src/assets/expence.png'
  }
];


export default function Projects() {
  return (
    <section id="projects" className="bg-primary py-20 px-6 text-center overflow-hidden">
      <h2 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-12">My Projects</h2>

      {/* Top Static Projects */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 mb-16">
        {topProjects.map((project, idx) => (
          <div key={idx} className="bg-accent rounded-xl overflow-hidden shadow hover:shadow-yellow-400 transition duration-300">
            <img src={project.img} alt={project.title} className="w-full h-48 object-cover" />
            <div className="p-4 text-left">
              <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
              <p className="text-gray-400 mb-3">{project.desc}</p>
              <div className="flex gap-4">
                <a href={project.github} className="text-blue-400 hover:underline">GitHub</a>
                <a href={project.link} className="text-yellow-400 hover:underline">Live Demo</a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Scrolling Marquee Projects */}
      <div className="group relative w-full overflow-hidden">
        <div className="flex animate-marquee gap-8 whitespace-nowrap px-2">
          {[...moreProjects, ...moreProjects].map((project, idx) => (
            <div
              key={idx}
              className="min-w-[320px] max-w-sm bg-accent rounded-xl shadow hover:shadow-yellow-400 transition duration-300 text-left"
            >
              <img src={project.img} alt={project.title} className="w-full h-40 object-cover rounded-t-xl" />
              <div className="p-4">
                <h3 className="text-white font-semibold text-lg mb-1">{project.title}</h3>
                <p className="text-sm text-gray-400 mb-2">{project.desc}</p>
                <div className="flex gap-3">
                  <a href={project.github} className="text-blue-400 hover:underline text-sm">GitHub</a>
                  {/* <a href={project.link} className="text-yellow-400 hover:underline text-sm">Live Demo</a> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
