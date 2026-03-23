import { motion } from 'motion/react';
import { Code, Layout, Rocket, Shield, Zap, Globe } from 'lucide-react';

const services = [
  {
    title: 'Web Development',
    description: 'Custom web applications built with modern frameworks for maximum performance and scalability.',
    icon: Code,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
  },
  {
    title: 'UI/UX Design',
    description: 'User-centric designs that provide intuitive experiences and stunning visual aesthetics.',
    icon: Layout,
    color: 'text-purple-500',
    bg: 'bg-purple-500/10',
  },
  {
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure setup and management to keep your business running 24/7.',
    icon: Globe,
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10',
  },
  {
    title: 'Cyber Security',
    description: 'Advanced security protocols to protect your digital assets and customer data.',
    icon: Shield,
    color: 'text-red-500',
    bg: 'bg-red-500/10',
  },
  {
    title: 'Optimization',
    description: 'Performance tuning and SEO strategies to ensure your website ranks high and loads fast.',
    icon: Zap,
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
  },
  {
    title: 'Digital Strategy',
    description: 'Comprehensive roadmaps to help your business navigate the digital landscape effectively.',
    icon: Rocket,
    color: 'text-indigo-500',
    bg: 'bg-indigo-500/10',
  },
];

const Services = ({ preview = false }) => {
  const displayServices = preview ? services.slice(0, 3) : services;

  return (
    <section className="py-24 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Our <span className="text-primary">Expertise</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-2xl mx-auto"
          >
            We provide a wide range of IT solutions tailored to your specific business needs.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 hover:border-primary/50 group"
            >
              <div className={`w-14 h-14 rounded-xl ${service.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon className={`w-7 h-7 ${service.color}`} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-slate-400 leading-relaxed mb-6">
                {service.description}
              </p>
              <ul className="space-y-2">
                {['Scalable Architecture', 'Modern Tech Stack', 'User Focused'].map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2 text-sm text-slate-500">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
