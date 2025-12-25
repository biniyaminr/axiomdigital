import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Globe, Code, Palette, Award, Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { projects, clients } from './data';

function App() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.3]);

  const filteredProjects = selectedFilter === 'All'
    ? projects
    : projects.filter(p => p.category === selectedFilter);

  return (
    <div className="bg-[#0a0a0a] text-white overflow-x-hidden">
      <Navbar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      <Hero opacity={opacity} />
      <TrustedByMarquee />
      <Portfolio
        selectedFilter={selectedFilter}
        setSelectedFilter={setSelectedFilter}
        filteredProjects={filteredProjects}
      />
      <Services />
      <About />
      <Footer />
    </div>
  );
}

function Navbar({ mobileMenuOpen, setMobileMenuOpen }: {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Work', 'Services', 'About', 'Contact'];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-zinc-800' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <motion.div
            className="text-2xl font-bold tracking-tighter"
            whileHover={{ scale: 1.05 }}
          >
            AXIOS LIFE
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-zinc-400 hover:text-white transition-colors duration-200 text-sm font-medium"
              >
                {link}
              </a>
            ))}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-black px-6 py-2.5 rounded-full font-medium text-sm hover:bg-zinc-200 transition-colors"
            >
              Start a Project
            </motion.button>
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden bg-[#0a0a0a] border-t border-zinc-800"
        >
          <div className="px-6 py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="block text-zinc-400 hover:text-white transition-colors text-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link}
              </a>
            ))}
            <button className="w-full bg-white text-black px-6 py-3 rounded-full font-medium">
              Start a Project
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}

function Hero({ opacity }: { opacity: any }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-900/50 via-[#0a0a0a] to-[#0a0a0a]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-zinc-800/20 via-transparent to-transparent" />

      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-5xl mx-auto text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-block mb-6"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800/50 border border-zinc-700">
            <Globe size={16} className="text-zinc-400" />
            <span className="text-sm text-zinc-400">Operating Globally</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight leading-none"
        >
          Global Digital Infrastructure.
          <br />
          <span className="text-zinc-400">Kingdom Purpose.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto mb-12"
        >
          A Multi-Disciplinary Studio bridging Silicon Valley Tech,
          European Business, and African Creativity.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-zinc-200 transition-colors"
          >
            View Our Work
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border border-zinc-700 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-zinc-900 transition-colors"
          >
            Get in Touch
          </motion.button>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-zinc-700 rounded-full flex items-start justify-center p-2"
        >
          <motion.div className="w-1.5 h-1.5 bg-white rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}

function TrustedByMarquee() {
  return (
    <section className="py-16 border-y border-zinc-800 overflow-hidden">
      <div className="flex items-center gap-8 animate-marquee whitespace-nowrap">
        {[...clients, ...clients].map((client, index) => (
          <span
            key={index}
            className="text-2xl md:text-3xl font-bold text-zinc-700 hover:text-zinc-500 transition-colors"
          >
            {client} •
          </span>
        ))}
      </div>
    </section>
  );
}

function Portfolio({
  selectedFilter,
  setSelectedFilter,
  filteredProjects
}: {
  selectedFilter: string;
  setSelectedFilter: (filter: string) => void;
  filteredProjects: any[];
}) {
  const filters = ['All', 'Coffee', 'Tech', 'Media'];

  return (
    <section id="work" className="py-24 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-8">Selected Work.</h2>

          <div className="flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-6 py-2.5 rounded-full font-medium transition-all ${
                  selectedFilter === filter
                    ? 'bg-white text-black'
                    : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-2xl ${
                index % 5 === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs px-3 py-1 rounded-full bg-zinc-800/80 text-zinc-300">
                        {project.category}
                      </span>
                      <span className="text-xs text-zinc-400 flex items-center gap-1">
                        <Globe size={12} />
                        {project.location}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                    <p className="text-sm text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {project.description}
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    {
      icon: <Palette size={32} />,
      title: "Brand Architecture",
      description: "Strategy, Identity Systems, & Visuals.",
      features: ["Brand Strategy", "Visual Identity", "Packaging Design", "Brand Guidelines"]
    },
    {
      icon: <Code size={32} />,
      title: "Web Engineering",
      description: "React/Next.js Platforms & SEO Systems.",
      features: ["Custom Web Apps", "E-commerce", "SEO Optimization", "Performance Tuning"]
    },
    {
      icon: <Globe size={32} />,
      title: "Media Production",
      description: "Cinematic Video, Sound Design, & Storytelling.",
      features: ["Video Production", "Sound Design", "Content Strategy", "Post-Production"]
    }
  ];

  return (
    <section id="services" className="py-24 px-6 lg:px-8 bg-zinc-900/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6">Services.</h2>
          <p className="text-xl text-zinc-400 max-w-2xl">
            End-to-end solutions for brands that refuse to be ordinary.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group p-8 rounded-2xl bg-zinc-800/30 border border-zinc-800 hover:border-zinc-700 transition-all duration-300 hover:bg-zinc-800/50"
            >
              <div className="mb-6 text-zinc-400 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-zinc-400 mb-6">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="text-sm text-zinc-500 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const credentials = [
    { icon: <Award size={24} />, text: "BSc Software Engineering" },
    { icon: <Award size={24} />, text: "BA Accounting & Finance" },
    { icon: <Award size={24} />, text: "Certified Filmmaker" }
  ];

  return (
    <section id="about" className="py-24 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-8">
              The Polymath Advantage.
            </h2>
            <p className="text-xl text-zinc-400 mb-8 leading-relaxed">
              Led by <span className="text-white font-semibold">Biniyam Dereje</span>.
              Bridging the gap between engineering and art. Building digital experiences
              that don't just function—they inspire, convert, and scale globally.
            </p>
            <p className="text-lg text-zinc-500 leading-relaxed">
              With a unique blend of technical expertise and creative vision, we deliver
              solutions that marry Silicon Valley innovation with authentic storytelling
              and business acumen.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {credentials.map((credential, index) => (
              <motion.div
                key={credential.text}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-center gap-4 p-6 rounded-xl bg-zinc-800/30 border border-zinc-800"
              >
                <div className="text-zinc-400">{credential.icon}</div>
                <span className="text-lg font-medium">{credential.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="py-24 px-6 lg:px-8 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8">
            Let's Build Your Legacy.
          </h2>
          <a
            href="mailto:hello@axioslife.com"
            className="text-2xl md:text-3xl text-zinc-400 hover:text-white transition-colors inline-flex items-center gap-2"
          >
            <Mail size={32} />
            hello@axioslife.com
          </a>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-12 border-t border-zinc-800">
          <div className="text-2xl font-bold">AXIOS LIFE</div>

          <div className="flex items-center gap-6">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              <Github size={24} />
            </a>
          </div>

          <div className="text-zinc-500 text-sm">
            © 2025 Axios Life. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

export default App;
