import { motion } from 'motion/react';
import { Target, Eye, Cpu, Rocket } from 'lucide-react';
import CTA from '../components/CTA';

const About = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Pioneering the <span className="text-primary">Digital Frontier</span>
          </h1>
          <p className="text-slate-400 max-w-3xl mx-auto text-lg leading-relaxed">
            Nova Tech was founded with a single mission: to empower businesses through innovative technology. We bridge the gap between complex problems and elegant digital solutions.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12 mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10"
          >
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Target className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
            <p className="text-slate-400 leading-relaxed">
              To provide world-class IT solutions that enable our clients to achieve their business goals efficiently and securely. We strive for excellence in every line of code we write.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10"
          >
            <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
              <Eye className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
            <p className="text-slate-400 leading-relaxed">
              To be the global leader in digital transformation, recognized for our innovation, integrity, and the lasting impact we create for our partners and the technology community.
            </p>
          </motion.div>
        </div>

        {/* Tech Stack */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Technologies We Master</h2>
            <p className="text-slate-500">We use the most modern and reliable tools to build your projects.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'React & Next.js', icon: Cpu },
              { name: 'Node.js & Express', icon: Rocket },
              { name: 'Tailwind CSS', icon: Cpu },
              { name: 'AWS & Azure', icon: Rocket },
              { name: 'TypeScript', icon: Cpu },
              { name: 'PostgreSQL & MongoDB', icon: Rocket },
              { name: 'Docker & K8s', icon: Cpu },
              { name: 'Python & AI', icon: Rocket },
            ].map((tech, i) => (
              <div key={i} className="glass-card p-6 flex flex-col items-center text-center group hover:border-primary/50">
                <tech.icon className="w-8 h-8 text-slate-400 group-hover:text-primary transition-colors mb-4" />
                <span className="text-white font-medium">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section Placeholder */}
        <div className="text-center mb-20">
          <h2 className="text-3xl font-bold text-white mb-12">The Minds Behind Nova Tech</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Alex Rivera', role: 'Founder & CEO', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300' },
              { name: 'Elena Chen', role: 'CTO', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300' },
              { name: 'Marcus Thorne', role: 'Head of Design', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300' },
            ].map((member, i) => (
              <div key={i} className="group">
                <div className="relative rounded-2xl overflow-hidden mb-6 aspect-square">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="text-xl font-bold text-white">{member.name}</h4>
                <p className="text-primary">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <CTA />
    </div>
  );
};

export default About;
