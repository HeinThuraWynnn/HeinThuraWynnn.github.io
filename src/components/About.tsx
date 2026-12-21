import React from 'react';
import { motion } from 'framer-motion';
import {
  Rocket,
  CheckCircle,
  Target,
  ArrowRight,
  Users,
  Download,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const About: React.FC = () => {
  const { theme } = useTheme();
  const features = [
    {
      title: "Innovation First",
      description: "Cutting-edge technology solutions using the latest frameworks and AI integration.",
      icon: Rocket,
      gradient: "from-champagne/20 to-mist/20",
      iconColor: "text-muted-foreground"
    },
    {
      title: "Quality Assured",
      description: "Rigorous testing and quality assurance processes ensuring reliable, scalable solutions.",
      icon: CheckCircle,
      gradient: "from-champagne/20 to-mist/20",
      iconColor: "text-muted-foreground"
    },
    {
      title: "Client Focused",
      description: "Dedicated support and customized solutions tailored to your specific business needs.",
      icon: Target,
      gradient: "from-champagne/20 to-mist/20",
      iconColor: "text-muted-foreground"
    }
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden transition-colors duration-300">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        {theme === 'dark' ? (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" />
            <div className="absolute inset-0 opacity-10" style={{
              background: `radial-gradient(circle at 25% 25%, rgba(216,185,149, 0.1) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(216,185,149, 0.1) 0%, transparent 50%)`
            }}></div>
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-cream to-gray-100 opacity-80" />
        )}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className={theme === 'dark' ? 'text-cream' : 'text-gray-900'}>About </span>
            <span className="heading-accent">
              Wynn Solutions Myanmar
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            We are a leading technology company in Myanmar, specializing in innovative software solutions
            and AI-powered applications. With over 10+ years of combined expertise, we deliver world-class
            digital solutions that drive business growth and technological advancement.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, rotateY: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`relative p-8 rounded-2xl text-center overflow-hidden group ${
                theme === 'dark'
                  ? 'bg-cream/5 border border-cream/10 backdrop-blur-xl'
                  : 'bg-cream border border-gray-100 shadow-lg'
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              <div className="relative z-10">
                <div className={`text-4xl mb-4 flex justify-center ${item.iconColor}`}>
                  <item.icon className="w-12 h-12" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4 transition-colors">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed transition-colors">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Leadership Teaser */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className={`rounded-3xl p-8 md:p-12 relative overflow-hidden ${
            theme === 'dark'
              ? 'bg-gradient-to-r from-neutral-900/20 to-neutral-900/20 border border-cream/10'
              : 'bg-gradient-to-r from-neutral-50 to-neutral-50 border border-gray-100'
          }`}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-left md:w-2/3">
              <div className="flex items-center gap-3 mb-4">
                <Users className="w-6 h-6 text-muted-foreground" />
                <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Leadership</span>
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-4">
                Led by Engineering Excellence
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Our team is guided by Hein Thura Wynn (Thomaz), a Lead Software Engineer and PMP Candidate with a proven track record in delivering high-performance solutions for multinational corporations.
              </p>
              <Link
                to="/about-thomaz"
                className={`inline-flex items-center gap-2 font-semibold transition-colors ${
                  theme === 'dark' ? 'text-neutral-400 hover:text-neutral-300' : 'text-neutral-700 hover:text-neutral-700'
                }`}
              >
                Meet our Lead Engineer <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="md:w-1/3 flex justify-center">
              <div className="relative w-32 h-32 md:w-40 md:h-40">
                 <div className="w-full h-full rounded-full bg-neutral-700 p-1 animate-spin-slow">
                  <div className={`w-full h-full rounded-full overflow-hidden ${theme === 'dark' ? 'bg-gray-800' : 'bg-cream'}`}>
                    <img
                      src="/thomaz.jpeg"
                      alt="Hein Thura Wynn"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Portfolio Download Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className={`inline-block p-8 rounded-3xl relative overflow-hidden ${
            theme === 'dark'
              ? 'bg-gradient-to-br from-gray-900 to-gray-800 border border-cream/10'
              : 'bg-cream border border-gray-100 shadow-xl'
          }`}>
            <div className="relative z-10 flex flex-col items-center">
              <div className={`w-16 h-16 rounded-2xl mb-4 flex items-center justify-center ${
                theme === 'dark' ? 'bg-neutral-500/10 text-neutral-400' : 'bg-neutral-50 text-neutral-700'
              }`}>
                <Download className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Request Our Portfolio</h3>
              <p className="text-muted-foreground mb-6 max-w-md">
                Get detailed insights into our developed websites and success stories.
                Request access to the client portfolio by email.
              </p>
              <a
                href="mailto:wynnsolutionsmyanmar@gmail.com?subject=Portfolio%20Request"
                className={`group relative px-8 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  theme === 'dark'
                    ? 'bg-neutral-700 hover:bg-neutral-800 text-cream shadow-lg shadow-neutral-500/25'
                    : 'bg-neutral-700 hover:bg-neutral-800 text-cream shadow-lg shadow-neutral-500/25'
                }`}
              >
                <span className="flex items-center gap-2">
                  Request Portfolio
                </span>
              </a>
            </div>

            {/* Background decoration */}
            <div className="absolute inset-0 opacity-30 pointer-events-none">
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-neutral-500/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-neutral-500/20 rounded-full blur-3xl" />
            </div>
          </div>
        </motion.div>
      </div>


    </section>
  );
};

export default About;
