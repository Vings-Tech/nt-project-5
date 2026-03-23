import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Innovating the Future</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              Building Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Solutions</span> That Drive Growth
            </h1>
            <p className="text-xl text-slate-400 mb-10 max-w-xl leading-relaxed">
              We help startups and enterprises build high-performance web applications, stunning UI/UX designs, and scalable cloud infrastructures.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="btn-primary flex items-center justify-center gap-2 group">
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/portfolio" className="btn-outline flex items-center justify-center">
                View Portfolio
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-8">
              <div>
                <div className="text-2xl font-bold text-white">500+</div>
                <div className="text-sm text-slate-500">Projects Delivered</div>
              </div>
              <div className="w-px h-10 bg-slate-800" />
              <div>
                <div className="text-2xl font-bold text-white">98%</div>
                <div className="text-sm text-slate-500">Client Satisfaction</div>
              </div>
              <div className="w-px h-10 bg-slate-800" />
              <div>
                <div className="text-2xl font-bold text-white">15+</div>
                <div className="text-sm text-slate-500">Awards Won</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl shadow-primary/10">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000"
                alt="Digital Solutions"
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 glass-card p-6 z-20"
            >
              <div className="text-accent font-bold text-xl">High Performance</div>
              <div className="text-slate-400 text-sm">Optimized for speed</div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-10 -left-10 glass-card p-6 z-20"
            >
              <div className="text-primary font-bold text-xl">Modern Stack</div>
              <div className="text-slate-400 text-sm">React • Node • Cloud</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
