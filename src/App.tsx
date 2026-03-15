import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, MotionValue } from 'framer-motion';
import { Globe, Code, Palette, Award, Github, Linkedin, Mail, Menu, X, ExternalLink, Star } from 'lucide-react';
import { projects, clients, Project, testimonials } from './data';
import ContactModal from './ContactModal';
import ProjectDetailModal from './ProjectDetailModal';

function App() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.3]);

  const filteredProjects = selectedFilter === 'All'
    ? projects
    : projects.filter(p => p.category === selectedFilter);

  useEffect(() => {
    if (selectedProject || zoomedImage || contactModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject, zoomedImage, contactModalOpen]);

  return (
    <div className="bg-[#0a0a0a] text-white overflow-x-hidden">
      <Navbar
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        onContactClick={() => setContactModalOpen(true)}
      />
      <Hero opacity={opacity} onContactClick={() => setContactModalOpen(true)} />
      <TrustedByMarquee />
      <Portfolio
        selectedFilter={selectedFilter}
        setSelectedFilter={setSelectedFilter}
        filteredProjects={filteredProjects}
        onProjectClick={setSelectedProject}
      />
      <Testimonials />
      <Services />
      <About />
      <Footer />

      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onImageZoom={setZoomedImage}
      />
      <ImageZoomModal
        imageUrl={zoomedImage}
        onClose={() => setZoomedImage(null)}
      />
    </div>
  );
}

function Navbar({ mobileMenuOpen, setMobileMenuOpen, onContactClick }: {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  onContactClick: () => void;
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
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-zinc-800' : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <motion.div
            className="text-2xl font-bold tracking-tighter"
            whileHover={{ scale: 1.05 }}
          >
            Apex Digital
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
              onClick={onContactClick}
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
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onContactClick();
              }}
              className="w-full bg-white text-black px-6 py-3 rounded-full font-medium"
            >
              Start a Project
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}

function Hero({ opacity, onContactClick }: { opacity: MotionValue<number>; onContactClick: () => void }) {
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
          A Multi-Disciplinary Studio bridging the Future of Digital Experiences Across Continents.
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
            onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View Our Work
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onContactClick}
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
  filteredProjects,
  onProjectClick
}: {
  selectedFilter: string;
  setSelectedFilter: (filter: string) => void;
  filteredProjects: Project[];
  onProjectClick: (project: Project) => void;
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
                className={`px-6 py-2.5 rounded-full font-medium transition-all ${selectedFilter === filter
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
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onProjectClick={onProjectClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  onProjectClick
}: {
  project: Project;
  index: number;
  onProjectClick: (project: Project) => void;
}) {
  const [isHovered, setIsHovered] = useState(false);

  const handleCardClick = (e: React.MouseEvent) => {
    // Only open modal if clicking outside the control bar area
    const target = e.target as HTMLElement;
    if (!target.closest('.control-bar')) {
      onProjectClick(project);
    }
  };

  return (
    <motion.div
      layoutId={`project-${project.id}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onClick={handleCardClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative overflow-hidden rounded-2xl cursor-pointer ${index % 5 === 0 ? 'md:col-span-2 md:row-span-2' : ''
        }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
        {project.title.includes('Simama') || project.image.toLowerCase().includes('logo') ? (
          <div className="w-full h-full flex items-center justify-center">
            <img
              src={project.image}
              alt={project.title}
              className="h-[80%] w-auto object-contain transition-transform duration-700 group-hover:scale-110"
            />
          </div>
        ) : (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        )}

        {/* Live System Badge */}
        {project.liveLink && (
          <div className="absolute top-3 right-3 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-sm border border-zinc-700/50">
            <div className="relative">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <div className="absolute inset-0 w-2 h-2 bg-green-500 rounded-full animate-ping opacity-75" />
            </div>
            <span className="text-xs font-medium text-white">Live System</span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

        {/* Frosted Glass Control Bar */}
        <AnimatePresence>
          {project.liveLink && isHovered && (
            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="control-bar absolute bottom-0 left-0 right-0 z-20"
              onMouseDown={(e) => e.stopPropagation()}
              onClick={(e) => e.stopPropagation()}
              onMouseUp={(e) => e.stopPropagation()}
            >
              <div className="bg-black/40 backdrop-blur-md border-t border-white/10 p-4">
                <div className="flex items-center justify-center gap-4">
                  {project.liveLink && (
                    <motion.a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => e.stopPropagation()}
                      className="relative group/btn p-3 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-200"
                      title="Launch Site"
                    >
                      <ExternalLink size={20} className="text-white" />
                      <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 text-xs bg-black/80 text-white rounded opacity-0 group-hover/btn:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                        Launch Site
                      </span>
                    </motion.a>
                  )}
                  {project.githubLink && (
                    <motion.a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => e.stopPropagation()}
                      className="relative group/btn p-3 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-200"
                      title="View Source"
                    >
                      <Github size={20} className="text-white" />
                      <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 text-xs bg-black/80 text-white rounded opacity-0 group-hover/btn:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                        View Source
                      </span>
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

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
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 lg:px-8 border-t border-zinc-800 relative bg-[#0a0a0a]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/5 via-transparent to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="flex justify-center gap-4 mb-8 flex-wrap">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-lg">
              <span className="font-bold text-white leading-none">Top Rated</span>
              <span className="text-sm text-[#14A800] font-medium ml-1">on Upwork</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-lg">
              <span className="font-bold text-white leading-none">5.0</span>
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-[#F59E0B] fill-[#F59E0B]" />
                ))}
              </div>
              <span className="text-sm text-[#1DBF73] font-medium ml-1">on Fiverr</span>
            </div>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold mb-6">Built by Proven Tech Talent.</h2>

          <div className="max-w-4xl mx-auto">
            <p className="text-lg md:text-xl text-zinc-400 leading-relaxed">
              UniAutoApp is engineered by <span className="text-white font-medium">Biniyam Dereje</span>, a highly-rated freelance front-end developer and marketing specialist based in Addis Ababa. With over 24 successfully completed international projects and consistent 5.0-star ratings across major platforms, the technical execution and user acquisition strategy are in proven hands.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.a
              href={testimonial.platformLink}
              target="_blank"
              rel="noopener noreferrer"
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className={`p-8 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex flex-col justify-between hover:bg-white/[0.06] transition-all duration-300 ${testimonial.platform === 'Upwork' ? 'hover:border-[#14A800]/50' : 'hover:border-[#1DBF73]/50'}`}
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className={`text-yellow-500 fill-yellow-500`} />
                    ))}
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${testimonial.platform === 'Upwork' ? 'bg-[#14A800]/20 text-[#14A800] border-[#14A800]/30' : 'bg-[#1DBF73]/20 text-[#1DBF73] border-[#1DBF73]/30'} border`}>
                    {testimonial.platform}
                  </span>
                </div>

                {testimonial.service && (
                  <div className="mb-4">
                    <span className="text-xs font-medium px-2 py-1 rounded bg-zinc-800 text-zinc-300">
                      [{testimonial.service}]
                    </span>
                  </div>
                )}

                <p className="text-lg text-white italic mb-10 leading-relaxed font-medium">"{testimonial.text}"</p>
              </div>

              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-white/10">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg uppercase shadow-lg ${testimonial.platform === 'Upwork' ? 'bg-[#14A800]' : 'bg-[#1DBF73]'}`}>
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm tracking-wide">{testimonial.name}</h4>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6">
          <motion.a
            href="https://www.upwork.com/freelancers/~01f0830667e3692ae9"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center gap-2 border border-[#14A800] text-[#14A800] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#14A800]/10 transition-colors w-full sm:w-auto"
          >
            View Upwork Profile <ExternalLink size={18} />
          </motion.a>

          <motion.a
            href="https://www.fiverr.com/biniyam1221?public_mode=true"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center gap-2 border border-[#1DBF73] text-[#1DBF73] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#1DBF73]/10 transition-colors w-full sm:w-auto"
          >
            View Fiverr Profile <ExternalLink size={18} />
          </motion.a>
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
            href="mailto:benjamindereje12@gmail.com"
            className="text-2xl md:text-3xl text-zinc-400 hover:text-white transition-colors inline-flex items-center gap-2"
          >
            <Mail size={32} />
            benjamindereje12@gmail.com
          </a>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-12 border-t border-zinc-800">
          <div className="text-2xl font-bold">Apex Digital</div>

          <div className="flex items-center gap-6">
            <a
              href="https://www.linkedin.com/in/biniyam-dereje-765b7a193/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://github.com/biniyaminr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              <Github size={24} />
            </a>
          </div>

          <div className="text-zinc-500 text-sm">
            © 2026 Apex Digital. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}



function ImageZoomModal({
  imageUrl,
  onClose
}: {
  imageUrl: string | null;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (imageUrl) {
      window.addEventListener('keydown', handleEscape);
      return () => window.removeEventListener('keydown', handleEscape);
    }
  }, [imageUrl, onClose]);

  if (!imageUrl) return null;

  return (
    <AnimatePresence>
      {imageUrl && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-[60] flex items-center justify-center p-4"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 hover:bg-zinc-800 rounded-full transition-colors z-10"
            >
              <X size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="max-w-7xl max-h-[90vh] w-full h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={imageUrl}
                alt="Zoomed view"
                className="w-full h-full object-contain rounded-lg"
              />
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default App;
