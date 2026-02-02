'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Shield, Zap, TrendingDown, Clock, Star, CheckCircle2, 
  ArrowRight, Building2, Users, BarChart3, Workflow, 
  Headphones, Award, ChevronRight, Menu, X, 
  DollarSign, LineChart, Settings, Globe
} from 'lucide-react';

// Animated counter component
function AnimatedCounter({ end, suffix = '', prefix = '' }: { end: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = end / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    
    return () => clearInterval(timer);
  }, [end]);
  
  return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
}

// Navigation
function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-ess-navy/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-ess-blue to-ess-cyan flex items-center justify-center">
              <span className="text-white font-bold text-xl">E</span>
            </div>
            <span className="text-white font-semibold text-lg hidden sm:block">Enterprise Software Solutions</span>
            <span className="text-white font-semibold text-lg sm:hidden">ESS</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-gray-300 hover:text-white transition">Services</a>
            <a href="#why-ess" className="text-gray-300 hover:text-white transition">Why ESS</a>
            <a href="#reviews" className="text-gray-300 hover:text-white transition">Reviews</a>
            <a href="#contact" className="btn-gradient text-white px-6 py-2.5 rounded-lg font-medium shadow-lg shadow-ess-blue/25 hover:shadow-ess-blue/40 transition-all">
              Get Free Audit
            </a>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-ess-navy/95 backdrop-blur-md border-t border-white/10"
        >
          <div className="px-4 py-6 space-y-4">
            <a href="#services" className="block text-gray-300 hover:text-white">Services</a>
            <a href="#why-ess" className="block text-gray-300 hover:text-white">Why ESS</a>
            <a href="#reviews" className="block text-gray-300 hover:text-white">Reviews</a>
            <a href="#contact" className="block btn-gradient text-white px-6 py-3 rounded-lg font-medium text-center">
              Get Free Audit
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

// Hero Section
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-ess-blue/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-ess-cyan/20 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        {/* Trust badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8"
        >
          <div className="flex -space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            ))}
          </div>
          <span className="text-white/90 text-sm font-medium">1,000+ reviews · 4.9 stars</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
        >
          Stop Overpaying<br />
          <span className="text-gradient">Microsoft.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8"
        >
          We audit your licenses, find the waste, and cut your Microsoft spend by{' '}
          <span className="text-ess-green font-semibold">20-25%</span>. 
          Trusted by the U.S. Navy, BP, and Jiffy Lube.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a 
            href="#contact" 
            className="btn-gradient text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg shadow-ess-blue/30 hover:shadow-ess-blue/50 transition-all flex items-center gap-2 group"
          >
            Get Your Free Audit
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#how-it-works" 
            className="text-white border border-white/30 hover:border-white/50 px-8 py-4 rounded-xl font-medium text-lg transition-all hover:bg-white/5"
          >
            See How It Works
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-4xl mx-auto"
        >
          {[
            { value: 20, suffix: '%+', label: 'Average Savings' },
            { value: 30, suffix: ' min', label: 'License Delivery' },
            { value: 1000, suffix: '+', label: 'Happy Customers' },
            { value: 10, suffix: '+ yrs', label: 'Microsoft Expertise' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-white rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}

// Problem Section
function Problem() {
  const problems = [
    { icon: DollarSign, title: "Overpaying by 20-30%", desc: "Most businesses buy more licenses than they use. Microsoft's pricing complexity is designed to upsell, not optimize." },
    { icon: LineChart, title: "Zero Usage Visibility", desc: "You're renewing licenses on autopilot without knowing which ones are actually being used—or wasted." },
    { icon: Clock, title: "Procurement Nightmares", desc: "Buying software shouldn't take 6 weeks of vendor calls, RFPs, and approval chains." },
    { icon: Settings, title: "Manual Everything", desc: "Your Microsoft stack doesn't talk to your other tools. Every integration is manual effort that didn't need to be." },
  ];

  return (
    <section className="py-24 bg-ess-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Microsoft Licensing Shouldn't Be This Hard
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Enterprise software is complex by design. Most businesses just pay the bill without questioning it.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-ess-blue/50 transition-all"
            >
              <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center mb-4">
                <problem.icon className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{problem.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{problem.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Solution Section
function Solution() {
  return (
    <section id="how-it-works" className="py-24 bg-gradient-to-b from-ess-deep to-ess-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            How ESS <span className="text-gradient">Saves You Money</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A simple 3-step process that turns your Microsoft spend from a cost center into a competitive advantage.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-ess-blue to-ess-cyan" />
          
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              { 
                step: '01', 
                title: 'Audit', 
                desc: 'We analyze your actual Microsoft usage—not just user count—to identify waste, over-provisioned licenses, and optimization opportunities.',
                icon: BarChart3 
              },
              { 
                step: '02', 
                title: 'Optimize', 
                desc: 'We restructure your licensing agreements, right-size your subscriptions, and eliminate the spend that\'s not delivering value.',
                icon: TrendingDown 
              },
              { 
                step: '03', 
                title: 'Automate', 
                desc: 'We connect your Microsoft stack to the rest of your business, turning software investment into operational efficiency.',
                icon: Workflow 
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative bg-ess-navy/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-ess-blue/50 transition-all"
              >
                <div className="lg:absolute lg:-top-4 lg:left-1/2 lg:-translate-x-1/2 inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-ess-blue to-ess-cyan mb-6 lg:mb-0">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <div className="lg:mt-8">
                  <div className="text-ess-cyan font-mono text-sm mb-2">Step {item.step}</div>
                  <h3 className="text-white font-bold text-2xl mb-4">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Services Section
function Services() {
  const services = [
    {
      icon: Shield,
      title: 'Licensing Optimization',
      desc: 'Deep-dive audits that find 20-25% savings across M365, Azure, and Dynamics 365.',
      features: ['Usage analytics', 'EA negotiations', 'Compliance auditing'],
    },
    {
      icon: Zap,
      title: 'Perpetual Licenses',
      desc: 'Microsoft Office, Visio, Project, and more—delivered in 30-60 minutes.',
      features: ['Direct downloads', 'Volume licensing', '30-day warranty'],
    },
    {
      icon: Globe,
      title: 'Cloud Migration',
      desc: 'Microsoft 365 and Azure migrations backed by licensed engineers.',
      features: ['Tenant setup', 'Data migration', '24/7 support'],
    },
    {
      icon: Workflow,
      title: 'Business Automation',
      desc: 'Connect Microsoft to your entire stack with n8n, Make, and Zapier.',
      features: ['Workflow design', 'API integrations', 'Power Automate'],
    },
  ];

  return (
    <section id="services" className="py-24 bg-ess-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Everything Microsoft, Optimized
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From quick license purchases to enterprise-wide optimization, we're your complete Microsoft partner.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-ess-blue/50 hover:bg-white/10 transition-all"
            >
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-ess-blue/20 to-ess-cyan/20 flex items-center justify-center flex-shrink-0 group-hover:from-ess-blue/30 group-hover:to-ess-cyan/30 transition-all">
                  <service.icon className="w-7 h-7 text-ess-cyan" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-xl mb-2">{service.title}</h3>
                  <p className="text-gray-400 mb-4">{service.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, j) => (
                      <span key={j} className="text-sm text-ess-cyan/80 bg-ess-cyan/10 px-3 py-1 rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Why ESS Section
function WhyESS() {
  const reasons = [
    { icon: TrendingDown, title: '20-25% Savings', desc: 'Average reduction in Microsoft spend after our optimization audit.' },
    { icon: Clock, title: '30-60 Min Delivery', desc: 'Perpetual licenses delivered via direct download—not days, not weeks.' },
    { icon: Star, title: '1,000+ Reviews', desc: '4.9 stars from solo operators to the U.S. Navy and BP.' },
    { icon: Headphones, title: '24/7 Support', desc: 'Licensed Microsoft engineers, not tier-1 script readers.' },
    { icon: Shield, title: '30-Day Guarantee', desc: 'Full refund on perpetual licenses. Zero risk to try.' },
    { icon: Award, title: 'Microsoft Partner', desc: 'One of the few partners that leads with optimization, not upselling.' },
  ];

  return (
    <section id="why-ess" className="py-24 bg-gradient-to-b from-ess-navy to-ess-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Why 1,000+ Businesses Choose ESS
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We're not just another Microsoft reseller. We're the partner that saves you money first.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-ess-cyan/50 transition-all group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-ess-blue/20 to-ess-cyan/20 rounded-xl flex items-center justify-center mb-4 group-hover:from-ess-blue/30 group-hover:to-ess-cyan/30 transition-all">
                <reason.icon className="w-6 h-6 text-ess-cyan" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{reason.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonials Section
function Testimonials() {
  const testimonials = [
    {
      quote: "ESS found $47K in wasted licenses we didn't even know we had. The audit paid for itself 10x over.",
      author: "IT Director",
      company: "Manufacturing Company (200 employees)",
      rating: 5,
    },
    {
      quote: "License delivered in 23 minutes. I've never seen procurement move that fast. Will never buy software any other way.",
      author: "Small Business Owner",
      company: "Marketing Agency",
      rating: 5,
    },
    {
      quote: "They restructured our Enterprise Agreement and saved us 25% on our Dynamics 365 spend. Microsoft partners usually just sell—ESS actually optimizes.",
      author: "CTO",
      company: "SaaS Startup (75 employees)",
      rating: 5,
    },
  ];

  return (
    <section id="reviews" className="py-24 bg-ess-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-white/10 rounded-full px-4 py-2 mb-6">
            <div className="flex -space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className="text-white font-medium">4.9/5 from 1,000+ reviews</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Trusted by Companies Like Yours
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From solo operators to the U.S. Navy—here's what our customers say.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8"
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-white/90 mb-6 leading-relaxed">"{testimonial.quote}"</p>
              <div>
                <div className="text-white font-medium">{testimonial.author}</div>
                <div className="text-gray-500 text-sm">{testimonial.company}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400 mb-4">Trusted by industry leaders</p>
          <div className="flex flex-wrap items-center justify-center gap-8 text-gray-500">
            <span className="text-xl font-semibold">U.S. Navy</span>
            <span className="text-xl font-semibold">BP</span>
            <span className="text-xl font-semibold">Jiffy Lube</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// CTA Section
function CTA() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-ess-deep to-ess-navy">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-ess-blue/20 to-ess-cyan/20 backdrop-blur-sm border border-white/20 rounded-3xl p-8 md:p-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Stop Overpaying?
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Get a free licensing audit this week. We'll show you exactly where you're overspending—and how much you can save.
          </p>
          
          <form className="max-w-md mx-auto space-y-4">
            <input
              type="email"
              placeholder="Work email"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-ess-cyan transition-colors"
            />
            <input
              type="text"
              placeholder="Company name"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-ess-cyan transition-colors"
            />
            <button
              type="submit"
              className="w-full btn-gradient text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg shadow-ess-blue/30 hover:shadow-ess-blue/50 transition-all flex items-center justify-center gap-2 group"
            >
              Get Free Audit
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
          
          <p className="text-gray-400 text-sm mt-6">
            No spam. No obligation. Just savings.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="bg-ess-deep border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-ess-blue to-ess-cyan flex items-center justify-center">
              <span className="text-white font-bold text-xl">E</span>
            </div>
            <div>
              <div className="text-white font-semibold">Enterprise Software Solutions</div>
              <div className="text-gray-500 text-sm">Tempe, Arizona</div>
            </div>
          </div>
          
          <div className="flex items-center gap-6 text-gray-400 text-sm">
            <a href="#" className="hover:text-white transition">Privacy</a>
            <a href="#" className="hover:text-white transition">Terms</a>
            <a href="#" className="hover:text-white transition">Contact</a>
          </div>
          
          <div className="text-gray-500 text-sm">
            © 2025 ESS LLC. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main Page
export default function Home() {
  return (
    <main className="bg-ess-navy min-h-screen">
      <Nav />
      <Hero />
      <Problem />
      <Solution />
      <Services />
      <WhyESS />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
