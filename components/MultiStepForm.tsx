"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, CheckCircle2, Loader2 } from "lucide-react";
import { supabase } from "../lib/supabase";

const domains = [
  { id: "Web", label: "Web Solutions", color: "border-[#3B82F6] text-[#3B82F6]" },
  { id: "Robotics", label: "Robotics & IoT", color: "border-[#F97316] text-[#F97316]" },
  { id: "Python", label: "Software & Python", color: "border-[#22C55E] text-[#22C55E]" },
  { id: "AI/ML", label: "AI, ML & Deep Learning", color: "border-[#A855F7] text-[#A855F7]" },
  { id: "HCI", label: "HCI & UI/UX", color: "border-[#EC4899] text-[#EC4899]" },
];

export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    academicLevel: "Engineering",
    domain: "",
    requirements: "",
    deadline: "",
  });

  const getAccentColor = () => {
    if (!formData.domain) return "#FFC107";
    const d = domains.find(d => d.id === formData.domain);
    // Extract hex from class or hardcode mapping
    const map: Record<string, string> = {
      "Web": "#3B82F6",
      "Robotics": "#F97316",
      "Python": "#22C55E",
      "AI/ML": "#A855F7",
      "HCI": "#EC4899",
    };
    return map[formData.domain] || "#FFC107";
  };

  const accentColor = getAccentColor();

  const handleNext = () => setStep(prev => prev + 1);
  const handlePrev = () => setStep(prev => prev - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const { error } = await supabase
        .from('inquiries')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            academic_level: formData.academicLevel,
            domain: formData.domain,
            requirements: formData.requirements,
            deadline: formData.deadline,
          }
        ]);

      if (error) {
        console.error("Submission error:", error);
        alert("There was an error submitting your request. Please try again.");
      } else {
        setIsSuccess(true);
      }
    } catch (err) {
      console.error(err);
      alert("An unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="py-20 text-center bg-[#111111] rounded-2xl border border-white/10 max-w-2xl mx-auto p-12">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
          <CheckCircle2 className="w-24 h-24 text-primary mx-auto mb-6" />
        </motion.div>
        <h2 className="text-3xl font-bold text-white mb-4">Quote Requested!</h2>
        <p className="text-gray-400">
          We've received your project details and will get back to you with a custom quote within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <section id="quote" className="py-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Let's Build It</h2>
          <p className="text-gray-400">Request a custom quote for your project.</p>
        </div>

        <div className="bg-[#1a1a1a] rounded-3xl p-8 md:p-12 border border-white/5 relative overflow-hidden">
          {/* Progress Bar */}
          <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
            <motion.div
              className="h-full"
              style={{ backgroundColor: accentColor }}
              initial={{ width: "25%" }}
              animate={{ width: `${(step / 4) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          <form onSubmit={handleSubmit} className="mt-4">
            <AnimatePresence mode="wait">
              {/* STEP 1: The Basics */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-bold text-white mb-6">The Basics</h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                    <input
                      required
                      type="email"
                      className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Academic Level</label>
                    <select
                      className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none"
                      value={formData.academicLevel}
                      onChange={e => setFormData({ ...formData, academicLevel: e.target.value })}
                    >
                      <option value="School">School</option>
                      <option value="College">College</option>
                      <option value="Engineering">Engineering / University</option>
                    </select>
                  </div>
                  <div className="flex justify-end pt-6">
                    <button
                      type="button"
                      onClick={handleNext}
                      disabled={!formData.name || !formData.email}
                      className="bg-white text-black px-8 py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      Next Step
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 2: Project Domain */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-bold text-white mb-6">Project Domain</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {domains.map(d => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, domain: d.id })}
                        className={`p-4 rounded-xl border text-left transition-all ${
                          formData.domain === d.id
                            ? `bg-white/10 ${d.color}`
                            : "border-white/10 text-gray-400 hover:bg-white/5"
                        }`}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-between pt-6">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="px-6 py-3 rounded-xl font-medium text-gray-400 hover:text-white transition-all"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      disabled={!formData.domain}
                      className="text-black px-8 py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                      style={{ backgroundColor: formData.domain ? accentColor : "#fff" }}
                    >
                      Next Step
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: The Details */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-bold text-white mb-6">The Details</h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Requirements</label>
                    <textarea
                      required
                      rows={5}
                      className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2"
                      style={{ outlineColor: accentColor }}
                      value={formData.requirements}
                      onChange={e => setFormData({ ...formData, requirements: e.target.value })}
                      placeholder="Describe what you need built..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Attachments (Optional)</label>
                    <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:bg-white/5 transition-colors cursor-pointer">
                      <UploadCloud className="w-8 h-8 text-gray-500 mx-auto mb-3" />
                      <p className="text-sm text-gray-400">Drag & drop files or click to upload</p>
                      <p className="text-xs text-gray-600 mt-1">Rubrics, assignments, or wireframes</p>
                    </div>
                  </div>
                  <div className="flex justify-between pt-6">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="px-6 py-3 rounded-xl font-medium text-gray-400 hover:text-white transition-all"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      disabled={!formData.requirements}
                      className="text-black px-8 py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                      style={{ backgroundColor: accentColor }}
                    >
                      Next Step
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 4: Timeline */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-bold text-white mb-6">Timeline</h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Expected Deadline</label>
                    <input
                      required
                      type="date"
                      className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 color-scheme-dark"
                      style={{ outlineColor: accentColor }}
                      value={formData.deadline}
                      onChange={e => setFormData({ ...formData, deadline: e.target.value })}
                    />
                  </div>
                  <div className="flex justify-between pt-6">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="px-6 py-3 rounded-xl font-medium text-gray-400 hover:text-white transition-all"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={!formData.deadline || isSubmitting}
                      className="flex items-center gap-2 text-black px-8 py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                      style={{ backgroundColor: accentColor, boxShadow: `0 0 20px ${accentColor}80` }}
                    >
                      {isSubmitting && <Loader2 className="w-5 h-5 animate-spin" />}
                      Submit for Custom Quote
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  );
}
