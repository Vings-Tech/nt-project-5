import { motion } from 'motion/react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';
import { CheckCircle2, TrendingUp, Users, Globe } from 'lucide-react';

const Home = () => {
  const features = [
    {
      title: 'Expert Team',
      desc: 'Highly skilled professionals with years of industry experience.',
      icon: Users,
    },
    {
      title: 'Global Reach',
      desc: 'Serving clients across the globe with localized solutions.',
      icon: Globe,
    },
    {
      title: 'Growth Focused',
      desc: 'Our solutions are designed to scale with your business.',
      icon: TrendingUp,
    },
  ];

  return (
    <div className="bg-background">
      <Hero />

      {/* Why Choose Us */}
      <section className="py-24 border-y border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
                Why Businesses <span className="text-primary">Trust</span> Nova Tech
              </h2>
              <div className="space-y-8">
                {features.map((feature) => (
                  <div key={feature.title} className="flex gap-6">
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-2">{feature.title}</h4>
                      <p className="text-slate-400">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=400"
                    alt="Team"
                    className="rounded-2xl w-full h-64 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="glass-card p-6">
                    <div className="text-3xl font-bold text-accent mb-1">100%</div>
                    <div className="text-sm text-slate-500">Secure Solutions</div>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="glass-card p-6">
                    <div className="text-3xl font-bold text-primary mb-1">24/7</div>
                    <div className="text-sm text-slate-500">Premium Support</div>
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=400"
                    alt="Meeting"
                    className="rounded-2xl w-full h-64 object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Services preview={true} />
      
      <Testimonials />
      
      <CTA />
    </div>
  );
};

export default Home;
