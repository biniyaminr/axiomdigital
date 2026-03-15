import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Globe, ExternalLink, ZoomIn } from 'lucide-react';
import { Project } from './data';

interface ProjectDetailModalProps {
    project: Project | null;
    onClose: () => void;
    onImageZoom: (imageUrl: string) => void;
}

export default function ProjectDetailModal({ project, onClose, onImageZoom }: ProjectDetailModalProps) {
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        if (project) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleEscape);
            return () => {
                document.body.style.overflow = 'unset';
                window.removeEventListener('keydown', handleEscape);
            };
        }
    }, [project, onClose]);

    if (!project) return null;

    return (
        <AnimatePresence>
            {project && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-md z-50"
                    />
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 pointer-events-none">
                        <motion.div
                            layoutId={`project-${project.id}`}
                            className="w-full max-w-5xl h-[90vh] bg-zinc-900 rounded-3xl overflow-hidden flex flex-col pointer-events-auto border border-zinc-800 shadow-2xl"
                        >
                            {/* Header Image Area */}
                            <div className="relative h-64 md:h-80 shrink-0">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent" />

                                <button
                                    onClick={onClose}
                                    className="absolute top-6 right-6 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white backdrop-blur-sm transition-colors"
                                >
                                    <X size={24} />
                                </button>

                                <div className="absolute bottom-6 left-6 md:left-10">
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 }}
                                    >
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-sm font-medium border border-white/10">
                                                {project.category}
                                            </span>
                                            <span className="flex items-center gap-1.5 text-zinc-300 text-sm bg-black/30 px-3 py-1 rounded-full backdrop-blur-md">
                                                <Globe size={14} />
                                                {project.location}
                                            </span>
                                        </div>
                                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">{project.title}</h2>
                                    </motion.div>
                                </div>
                            </div>

                            {/* Scrollable Body */}
                            <div className="flex-1 overflow-y-auto custom-scrollbar">
                                <div className="p-6 md:p-10">
                                    <div className="flex flex-col md:flex-row gap-10 mb-12">
                                        <div className="flex-1">
                                            <p className="text-lg text-zinc-300 leading-relaxed font-light">
                                                {project.description}
                                            </p>
                                        </div>

                                        {project.liveLink && (
                                            <div className="shrink-0">
                                                <a
                                                    href={project.liveLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-semibold hover:bg-zinc-200 transition-colors"
                                                >
                                                    Visit Live Site
                                                    <ExternalLink size={18} />
                                                </a>
                                            </div>
                                        )}
                                    </div>

                                    {project.gallery && project.gallery.length > 0 && (
                                        <div className="space-y-6">
                                            <h3 className="text-2xl font-bold text-white">Project Gallery</h3>
                                            <div className="columns-1 md:columns-2 gap-6 space-y-6">
                                                {project.gallery.map((img, idx) => (
                                                    <motion.div
                                                        key={idx}
                                                        initial={{ opacity: 0, y: 20 }}
                                                        whileInView={{ opacity: 1, y: 0 }}
                                                        viewport={{ once: true }}
                                                        transition={{ delay: idx * 0.1 }}
                                                        className="break-inside-avoid relative group rounded-xl overflow-hidden cursor-pointer bg-zinc-800"
                                                        onClick={() => onImageZoom(img)}
                                                    >
                                                        <img
                                                            src={img}
                                                            alt={`Gallery ${idx + 1}`}
                                                            className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                                                            loading="lazy"
                                                        />
                                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <div className="bg-black/50 backdrop-blur-md p-3 rounded-full text-white">
                                                                <ZoomIn size={24} />
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
