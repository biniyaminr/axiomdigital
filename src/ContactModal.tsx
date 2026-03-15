
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Loader2, ChevronRight, ChevronLeft } from 'lucide-react';


interface FormData {
  service: string;
  name: string;
  email: string;
  company: string;
  budget: string;
  message: string;
}

const INITIAL_DATA: FormData = {
  service: '',
  name: '',
  email: '',
  company: '',
  budget: '',
  message: ''
};

export default function ContactModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(INITIAL_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Reset state when opening
      setStep(1);
      setFormData(INITIAL_DATA);
      setIsSuccess(false);
      setError(null);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const updateFields = (fields: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...fields }));
  };

  const handleNext = () => {
    if (step < 3) setStep(prev => prev + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(prev => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("https://formspree.io/f/mykndwra", {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          Name: formData.name,
          Email: formData.email,
          Service: formData.service,
          Company: formData.company,
          "Budget Range": formData.budget,
          Message: formData.message
        })
      });

      if (response.ok) {
        setIsSuccess(true);
        setFormData(INITIAL_DATA);
      } else {
        throw new Error("Failed to submit to Formspree");
      }
    } catch (err) {
      console.error('Form Submission Error:', err);
      setError('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Helper to check if step is valid
  const isStepValid = () => {
    if (step === 1) return !!formData.service;
    if (step === 2) return !!formData.name && !!formData.email;
    if (step === 3) return !!formData.budget && !!formData.message;
    return false;
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          onClick={e => e.stopPropagation()}
          className="bg-[#0a0a0a] border border-zinc-800 rounded-2xl w-full max-w-2xl overflow-hidden relative"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-zinc-800 rounded-full transition-colors z-10 text-zinc-400 hover:text-white"
          >
            <X size={24} />
          </button>

          {/* Progress Bar */}
          {!isSuccess && (
            <div className="absolute top-0 left-0 w-full h-1 bg-zinc-800">
              <div
                className="h-full bg-white transition-all duration-300 ease-out"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          )}

          <div className="p-8 md:p-12">
            {isSuccess ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check size={32} className="text-green-500" />
                </div>
                <h2 className="text-3xl font-bold mb-4">Message Sent!</h2>
                <p className="text-zinc-400 mb-8">
                  Thanks for reaching out. We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={onClose}
                  className="bg-white text-black px-8 py-3 rounded-full font-medium hover:bg-zinc-200 transition-colors"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {/* Step 1: Service Selection */}
                {step === 1 && (
                  <div className="space-y-6">
                    <h2 className="text-3xl font-bold">How can we help?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {['Web Engineering', 'Branding & Identity', 'Video Production', 'SEO & Marketing'].map((service) => (
                        <button
                          key={service}
                          type="button"
                          onClick={() => updateFields({ service })}
                          className={`p-4 rounded-xl border text-left transition-all ${formData.service === service
                            ? 'bg-white text-black border-white'
                            : 'bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:bg-zinc-800'
                            }`}
                        >
                          <span className="font-medium text-lg">{service}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 2: Client Details */}
                {step === 2 && (
                  <div className="space-y-6">
                    <h2 className="text-3xl font-bold">Tell us about yourself.</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-zinc-400 mb-2">Name</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={e => updateFields({ name: e.target.value })}
                          className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition-colors"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-zinc-400 mb-2">Email</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={e => updateFields({ email: e.target.value })}
                          className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition-colors"
                          placeholder="john@example.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-zinc-400 mb-2">Company (Optional)</label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={e => updateFields({ company: e.target.value })}
                          className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition-colors"
                          placeholder="Your Company Ltd."
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Project Scope */}
                {step === 3 && (
                  <div className="space-y-6">
                    <h2 className="text-3xl font-bold">Project details.</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-zinc-400 mb-2">Budget Range</label>
                        <div className="relative group">
                          <select
                            value={formData.budget}
                            onChange={(e) => updateFields({ budget: e.target.value })}
                            required
                            className="w-full bg-zinc-800/50 border border-zinc-700 text-white rounded-xl p-4 appearance-none focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all cursor-pointer"
                          >
                            <option value="" disabled className="text-zinc-500">Select Project Budget (ETB)</option>
                            <option value="< 25,000 ETB" className="bg-zinc-900 text-zinc-300">Under 25,000 ETB (Starter)</option>
                            <option value="25,000 - 75,000 ETB" className="bg-zinc-900 text-white">25,000 - 75,000 ETB (Standard)</option>
                            <option value="75,000 - 150,000 ETB" className="bg-zinc-900 text-white">75,000 - 150,000 ETB (Business)</option>
                            <option value="150,000 - 300,000 ETB" className="bg-zinc-900 text-white">150,000 - 300,000 ETB (Premium)</option>
                            <option value="300,000+ ETB" className="bg-zinc-900 text-yellow-500 font-bold">300,000+ ETB (Enterprise)</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-zinc-400 mb-2">Message</label>
                        <textarea
                          required
                          value={formData.message}
                          onChange={e => updateFields({ message: e.target.value })}
                          rows={4}
                          className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white transition-colors resize-none"
                          placeholder="Tell us about your project goals..."
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Error Message */}
                {error && (
                  <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-sm rounded-lg">
                    {error}
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between mt-8 pt-8 border-t border-zinc-800">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2"
                    >
                      <ChevronLeft size={20} />
                      Back
                    </button>
                  ) : (
                    <div />
                  )}

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      disabled={!isStepValid()}
                      className="bg-white text-black px-6 py-2.5 rounded-full font-medium hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      Next
                      <ChevronRight size={20} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={!isStepValid() || isSubmitting}
                      className="bg-white text-black px-8 py-2.5 rounded-full font-medium hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={20} className="animate-spin" />
                          Sending...
                        </>
                      ) : (
                        'Send Request'
                      )}
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
