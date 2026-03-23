import { motion } from 'motion/react';
import Services from '../components/Services';
import CTA from '../components/CTA';
import { CheckCircle2 } from 'lucide-react';

const ServicesPage = () => {
  const detailedServices = [
    {
      title: 'Web Development',
      desc: 'We build fast, secure, and scalable web applications using the latest technologies like React, Next.js, and Node.js.',
      benefits: ['SEO Optimized', 'Mobile Responsive', 'High Performance', 'Secure Architecture'],
    },
    {
      title: 'UI/UX Design',
      desc: 'Our design team creates intuitive and engaging user experiences that drive conversions and user satisfaction.',
      benefits: ['User Research', 'Wireframing', 'Prototyping', 'Visual Design'],
    },
    {
      title: 'Portfolio Development',
      desc: 'Showcase your work with a professional, high-converting portfolio website tailored to your brand.',
      benefits: ['Custom Branding', 'Interactive Elements', 'CMS Integration', 'Fast Loading'],
    },
    {
      title: 'Website Optimization',
      desc: 'We improve your website speed, SEO, and overall performance to ensure the best user experience.',
      benefits: ['Core Web Vitals', 'Image Optimization', 'Code Minification', 'Caching Strategies'],
    },
  ];

  return (
    <div className="pt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Our <span className="text-primary">Services</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Comprehensive digital solutions designed to help your business thrive in the modern technological landscape.
          </p>
        </div>

        <div className="grid gap-12 mb-32">
          {detailedServices.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 md:p-12 grid md:grid-cols-2 gap-12 items-center"
            >
              <div>
                <h3 className="text-3xl font-bold text-white mb-6">{service.title}</h3>
                <p className="text-slate-400 text-lg leading-relaxed mb-8">
                  {service.desc}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {service.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-center gap-2 text-slate-300">
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative rounded-2xl overflow-hidden aspect-video">
                <img
                  src={`https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800&sig=${i}`}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <Services />
      <CTA />
    </div>
  );
};

export default ServicesPage;
