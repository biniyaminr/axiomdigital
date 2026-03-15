import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, MotionValue } from 'framer-motion';
import { Globe, Code, Palette, Github, Linkedin, Menu, X, ExternalLink, Star, TrendingUp, Camera, Copy, Check } from 'lucide-react';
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

  const navLinks = [
    { name: 'Work', href: '#work' },
    { name: 'Capabilities', href: '#capabilities' },
    { name: 'Tech Stack', href: '#tech-stack' },
    { name: 'Reviews', href: '#reviews' }
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <motion.div
            className="text-2xl font-bold tracking-tighter"
            whileHover={{ scale: 1.05 }}
          >
            Axiom Digital
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-zinc-400 hover:text-white transition-colors duration-200 text-sm font-medium"
              >
                {link.name}
              </a>
            ))}
            <motion.a
              href="https://cal.com/axiomdigital/30min"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative px-6 py-2.5 rounded-full font-medium text-sm text-white overflow-hidden group border border-white/20 hover:border-blue-500/50 transition-colors"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10 flex items-center gap-2">Start a Project</span>
            </motion.a>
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
          className="md:hidden bg-[#0a0a0a] border-t border-white/10"
        >
          <div className="px-6 py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block text-zinc-400 hover:text-white transition-colors text-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onContactClick();
              }}
              className="w-full relative px-6 py-3 rounded-full font-medium text-white border border-white/20 overflow-hidden"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-500/30 to-purple-500/30" />
              <span className="relative z-10">Start a Project</span>
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}

function Hero({ opacity, onContactClick }: { opacity: MotionValue<number>; onContactClick: () => void }) {
  const tools = [
    { name: 'React', color: 'text-cyan-400', bg: 'bg-cyan-400/10' },
    { name: 'Next.js', color: 'text-white', bg: 'bg-white/10' },
    { name: 'Tailwind CSS', color: 'text-sky-400', bg: 'bg-sky-400/10' },
    { name: 'Figma', color: 'text-pink-400', bg: 'bg-pink-400/10' },
    { name: 'WordPress', color: 'text-blue-500', bg: 'bg-blue-500/10' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[#3B82F6]/20 to-[#8B5CF6]/20 blur-[120px] rounded-full mix-blend-screen animate-pulse pointer-events-none" />
      
      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center w-full"
      >
        <div className="text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-block mb-8"
          >
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
              <span className="text-sm text-zinc-300 font-medium">🌍 Operating Globally from Addis Ababa | ⭐ 5.0 Rated Studio</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight leading-tight"
          >
            Crafting <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-pulse">High-Performance</span> Digital Experiences.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-zinc-400 mb-10 max-w-xl"
          >
            We engineer lightning-fast websites, seamless UI/UX, and scalable web apps for forward-thinking brands. Built with precision. Designed to convert.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            <motion.a
              href="https://cal.com/axiomdigital/30min"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-zinc-200 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
            >
              Book a Discovery Call <ExternalLink size={18} />
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('tech-stack')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 rounded-full font-semibold text-lg text-white border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all backdrop-blur-sm"
            >
              View Tech Stack
            </motion.button>
          </motion.div>
        </div>

        <div className="relative h-[600px] hidden lg:block" id="tech-stack" style={{ perspective: '1000px' }}>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative w-full h-full transform-gpu transition-transform duration-700 hover:scale-105 relative"
            style={{ transformStyle: 'preserve-3d', transform: 'rotateY(-15deg) rotateX(10deg)' }}
          >
            {tools.map((tool, index) => (
              <motion.div
                key={tool.name}
                animate={{ 
                  y: [0, -15, 0]
                }}
                transition={{ 
                  duration: 4 + index, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: index * 0.5
                }}
                className={`absolute p-6 rounded-3xl border border-white/10 backdrop-blur-xl ${tool.bg} shadow-2xl flex items-center justify-center`}
                style={{
                  top: `${10 + index * 15}%`,
                  left: `${10 + (index % 3) * 20}%`,
                  width: '160px',
                  height: '160px',
                  zIndex: tools.length - index,
                  boxShadow: 'inset 0 0 20px rgba(255,255,255,0.05), 0 20px 40px rgba(0,0,0,0.5)',
                  transform: `translateZ(${index * 30}px)`
                }}
              >
                <div className="text-center">
                  <span className={`font-bold tracking-tight text-xl ${tool.color}`}>{tool.name}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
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
    <section id="reviews" className="py-24 px-6 lg:px-8 border-t border-white/5 relative overflow-hidden bg-[#0A0A0A]">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#3B82F6]/5 blur-[120px] rounded-full pointer-events-none" />
      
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
              <span className="font-bold text-white leading-none">Rated 5.0/5</span>
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-[#3B82F6] fill-[#3B82F6]" />
                ))}
              </div>
              <span className="text-sm text-zinc-300 font-medium ml-1">Worldwide</span>
            </div>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">
            Trusted across borders.
          </h2>
          <p className="text-xl text-zinc-400">
            Rated 5.0/5 on global platforms.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.a
              href={testimonial.platformLink}
              target="_blank"
              rel="noopener noreferrer"
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -5, boxShadow: 'inset 0 0 20px rgba(255,255,255,0.05)' }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className={`p-8 rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex flex-col justify-between transition-all duration-300 ${testimonial.platform === 'Upwork' ? 'hover:border-[#14A800]/50' : 'hover:border-[#1DBF73]/50'}`}
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className={`text-[#3B82F6] fill-[#3B82F6]`} />
                    ))}
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${testimonial.platform === 'Upwork' ? 'bg-[#14A800]/10 text-[#14A800] border-[#14A800]/20' : 'bg-[#1DBF73]/10 text-[#1DBF73] border-[#1DBF73]/20'} border`}>
                    {testimonial.platform}
                  </span>
                </div>

                <p className="text-lg text-white mb-10 leading-relaxed font-medium">"{testimonial.text}"</p>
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
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="capabilities" className="py-24 px-6 lg:px-8 relative mb-20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 tracking-tight">Capabilities.</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 h-auto md:h-[500px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ boxShadow: 'inset 0 0 40px rgba(59, 130, 246, 0.15)' }}
            className="group md:col-span-2 md:row-span-2 p-10 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-blue-500/40 transition-all duration-300 backdrop-blur-md flex flex-col justify-end relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 text-blue-500/10 group-hover:text-blue-500/30 transition-colors transform group-hover:scale-110 duration-500">
              <Code size={200} strokeWidth={1} />
            </div>
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-4 text-white">Custom Web Development</h3>
              <p className="text-xl text-zinc-400 max-w-md leading-relaxed">From Figma to fully functional Next.js/React web applications. Engineered for performance and scale.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ boxShadow: 'inset 0 0 30px rgba(139, 92, 246, 0.15)' }}
            className="group p-8 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-purple-500/40 transition-all duration-300 backdrop-blur-md flex flex-col justify-end relative overflow-hidden"
          >
            <div className="absolute top-4 right-4 text-purple-500/10 group-hover:text-purple-500/30 transition-colors transform group-hover:scale-110 duration-500">
              <Globe size={100} strokeWidth={1} />
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-3 text-white">High-Converting Landing Pages</h3>
              <p className="text-zinc-400">Pages engineered natively for conversion.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ boxShadow: 'inset 0 0 30px rgba(236, 72, 153, 0.15)' }}
            className="group p-8 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-pink-500/40 transition-all duration-300 backdrop-blur-md flex flex-col justify-end relative overflow-hidden"
          >
            <div className="absolute top-6 right-6 text-pink-500/10 group-hover:text-pink-500/30 transition-colors transform group-hover:scale-110 duration-500">
              <Palette size={80} strokeWidth={1} />
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-3 text-white">UI/UX Branding & Strategy</h3>
              <p className="text-zinc-400">Visual identity mapping.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const superpowers = [
    {
      icon: <Code size={22} />,
      title: 'Technical Architecture',
      subtext: 'Expert Next.js & React development for lightning-fast, scalable web apps.',
      iconColor: 'text-blue-400',
      iconBg: 'bg-blue-500/10',
      hoverBorder: 'hover:border-blue-500/40',
      hoverGlow: 'hover:shadow-[inset_0_0_30px_rgba(59,130,246,0.12)]',
    },
    {
      icon: <TrendingUp size={22} />,
      title: 'Business & Conversion Strategy',
      subtext: 'Leveraging financial acumen to build funnels that maximize ROI and drive revenue.',
      iconColor: 'text-emerald-400',
      iconBg: 'bg-emerald-500/10',
      hoverBorder: 'hover:border-emerald-500/40',
      hoverGlow: 'hover:shadow-[inset_0_0_30px_rgba(34,197,94,0.12)]',
    },
    {
      icon: <Camera size={22} />,
      title: 'Cinematic Brand Storytelling',
      subtext: 'Applying film school principles to UI motion, visual hierarchy, and brand narrative.',
      iconColor: 'text-amber-400',
      iconBg: 'bg-amber-500/10',
      hoverBorder: 'hover:border-amber-500/40',
      hoverGlow: 'hover:shadow-[inset_0_0_30px_rgba(245,158,11,0.12)]',
    },
  ];

  return (
    <section id="about" className="py-24 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 tracking-tight leading-tight">
              The Polymath Advantage.
            </h2>
            <p className="text-xl text-zinc-400 leading-relaxed">
              Led by <span className="text-white font-semibold">Biniyam Dereje</span>. Bridging the gap between hardcore engineering, financial strategy, and cinematic art. We don't just write code—we build digital experiences that inspire, convert, and scale globally.
            </p>
          </motion.div>

          {/* Right: Superpower Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-4"
          >
            {superpowers.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group flex items-start gap-5 p-6 rounded-2xl bg-white/[0.02] backdrop-blur-md border border-white/10 ${card.hoverBorder} ${card.hoverGlow} transition-all duration-300 cursor-default`}
              >
                <div className={`flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl ${card.iconBg} ${card.iconColor} transition-all duration-300`}>
                  {card.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-white text-base mb-1">{card.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{card.subtext}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const [copied, setCopied] = useState(false);
  const email = 'benjamindereje12@gmail.com';

  const handleCopy = () => {
    navigator.clipboard.writeText(email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <footer id="contact" className="py-32 px-6 lg:px-8 border-t border-white/[0.06]">
      <div className="max-w-5xl mx-auto">
        {/* Massive CTA Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-[6rem] xl:text-[7rem] font-bold mb-14 tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-zinc-500">
            Let's Build<br />Your Legacy.
          </h2>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Primary CTA */}
            <motion.a
              href="https://cal.com/axiomdigital/30min"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-bold text-base hover:bg-zinc-100 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.15)]">
              Book a Discovery Call <ExternalLink size={16} />
            </motion.a>

            {/* Secondary: Click-to-copy email pill */}
            <motion.button
              onClick={handleCopy}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 px-6 py-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-md text-zinc-300 text-base group"
            >
              <span>{email}</span>
              <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-white/10 group-hover:bg-white/20 transition-colors">
                {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} className="text-zinc-400" />}
              </span>
            </motion.button>
          </div>

          {copied && (
            <motion.p
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 text-sm text-emerald-400"
            >
              Email copied to clipboard!
            </motion.p>
          )}
        </motion.div>

        {/* Footer bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-white/[0.06]">
          <div className="text-xl font-bold tracking-tight">Axiom Digital</div>

          <div className="flex items-center gap-5">
            <a
              href="https://www.linkedin.com/in/biniyam-dereje-765b7a193/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://github.com/biniyaminr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors"
            >
              <Github size={20} />
            </a>
          </div>

          <div className="text-zinc-600 text-sm">
            © 2026 Axiom Digital. All rights reserved.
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
