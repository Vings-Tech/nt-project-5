import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import CTA from '../components/CTA';

const projects = [
  {
    title: 'E-Commerce Platform',
    desc: 'A full-scale online marketplace with real-time inventory and secure payments.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800',
    tags: ['React', 'Node.js', 'Stripe'],
    demo: '#',
    github: '#',
  },
  {
    title: 'FinTech Dashboard',
    desc: 'Complex data visualization and analytics for financial institutions.',
    image: 'https://images.unsplash.com/photo-1551288049-bbbda5366392?auto=format&fit=crop&q=80&w=800',
    tags: ['D3.js', 'TypeScript', 'AWS'],
    demo: '#',
    github: '#',
  },
  {
    title: 'HealthTech App',
    desc: 'Patient management system with encrypted data storage and telemedicine.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800',
    tags: ['Next.js', 'Firebase', 'Tailwind'],
    demo: '#',
    github: '#',
  },
  {
    title: 'SaaS Landing Page',
    desc: 'High-converting landing page for a modern software-as-a-service company.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    tags: ['React', 'Framer Motion'],
    demo: '#',
    github: '#',
  },
  {
    title: 'AI Content Generator',
    desc: 'Leveraging LLMs to generate high-quality marketing content automatically.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    tags: ['OpenAI', 'Python', 'React'],
    demo: '#',
    github: '#',
  },
  {
    title: 'Real Estate Portal',
    desc: 'Dynamic property listing and search engine with map integration.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800',
    tags: ['Google Maps', 'Express'],
    demo: '#',
    github: '#',
  },
];

const Portfolio = () => {
  return (
    <div className="pt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Our <span className="text-accent">Portfolio</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            A showcase of our best work, ranging from complex enterprise systems to elegant landing pages.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card overflow-hidden group"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <a href={project.demo} className="p-3 bg-primary rounded-full text-white hover:scale-110 transition-transform">
                    <ExternalLink className="w-6 h-6" />
                  </a>
                  <a href={project.github} className="p-3 bg-slate-800 rounded-full text-white hover:scale-110 transition-transform">
                    <Github className="w-6 h-6" />
                  </a>
                </div>
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 bg-slate-800 text-slate-400 text-xs font-medium rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {project.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <CTA />
    </div>
  );
};

export default Portfolio;
