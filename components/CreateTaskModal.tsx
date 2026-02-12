
import React, { useState, useMemo } from 'react';
import { ProofType } from '../types';
import { X, ChevronRight, Camera, FileText, Link, Github, AlignLeft, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn, getDetailedRelativeTime } from '../lib/utils';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (taskData: any) => Promise<void>;
}

const PROOF_OPTIONS = [
  { type: ProofType.PHOTO, label: 'Photo', icon: Camera, desc: 'Capture or upload an image' },
  { type: ProofType.FILE, label: 'File Upload', icon: FileText, desc: 'Any document or asset' },
  { type: ProofType.LINK, label: 'Link / URL', icon: Link, desc: 'Webpage or platform link' },
  { type: ProofType.GITHUB, label: 'GitHub Repo', icon: Github, desc: 'Public repo or PR' },
  { type: ProofType.TEXT, label: 'Text', icon: AlignLeft, desc: 'Written explanation' },
];

const CreateTaskModal: React.FC<CreateTaskModalProps> = ({ isOpen, onClose, onCreate }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [proofType, setProofType] = useState<ProofType>(ProofType.PHOTO);
  const [deadline, setDeadline] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const deadlinePreview = useMemo(() => {
    if (!deadline) return null;
    return getDetailedRelativeTime(new Date(deadline));
  }, [deadline]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !deadline) return;

    setIsSubmitting(true);
    await onCreate({
      title,
      description,
      proofType,
      deadline: new Date(deadline),
    });
    setIsSubmitting(false);
    
    setTitle('');
    setDescription('');
    setDeadline('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm" 
            onClick={onClose} 
          />
          
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="relative w-full max-w-xl bg-card border-t md:border border-zinc-800 rounded-t-[32px] md:rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
          >
            {/* Drawer Handle for Mobile */}
            <div className="w-full flex justify-center py-3 md:hidden">
              <div className="w-12 h-1.5 bg-zinc-800 rounded-full" />
            </div>

            <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between">
              <h2 className="text-xl font-bold">New Task</h2>
              <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-full transition-colors text-zinc-400">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-8 pb-12">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Task Title</label>
                  <input 
                    autoFocus
                    required
                    maxLength={100}
                    placeholder="What do you need to get done?"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-accent/50 outline-none transition-all text-base placeholder:text-zinc-600"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center ml-1">
                     <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Description</label>
                     <span className="text-[10px] text-zinc-600">{description.length}/500</span>
                  </div>
                  <textarea 
                    maxLength={500}
                    placeholder="Describe what 'done' looks like..."
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 h-32 focus:ring-2 focus:ring-accent/50 outline-none transition-all text-base resize-none placeholder:text-zinc-600"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Deadline</label>
                    <div className="space-y-2">
                      <input 
                        required
                        type="datetime-local"
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-accent/50 outline-none transition-all text-base [color-scheme:dark]"
                        value={deadline}
                        onChange={(e) => setDeadline(e.target.value)}
                      />
                      {deadlinePreview && (
                        <motion.div 
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-center gap-1.5 px-1"
                        >
                          <Clock size={12} className="text-accent" />
                          <span className="text-[11px] font-semibold text-accent/90">{deadlinePreview}</span>
                        </motion.div>
                      )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Proof Type</label>
                    <div className="relative group">
                      <select 
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 appearance-none focus:ring-2 focus:ring-accent/50 outline-none transition-all text-base"
                        value={proofType}
                        onChange={(e) => setProofType(e.target.value as ProofType)}
                      >
                        {PROOF_OPTIONS.map(opt => (
                          <option key={opt.type} value={opt.type}>{opt.label}</option>
                        ))}
                      </select>
                      <ChevronRight size={20} className="absolute right-5 top-1/2 -translate-y-1/2 rotate-90 text-zinc-500 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="bg-zinc-900/80 rounded-2xl p-5 border border-zinc-800">
                  <p className="text-[10px] text-zinc-500 mb-3 uppercase font-black tracking-widest">Selected Verification Method</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                      {React.createElement(PROOF_OPTIONS.find(o => o.type === proofType)?.icon || Camera, { size: 24, className: "text-accent" })}
                    </div>
                    <div>
                      <p className="text-sm font-bold">{PROOF_OPTIONS.find(o => o.type === proofType)?.label}</p>
                      <p className="text-xs text-zinc-500">{PROOF_OPTIONS.find(o => o.type === proofType)?.desc}</p>
                    </div>
                  </div>
                </div>
              </div>

              <motion.button 
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
                className="w-full bg-accent hover:bg-accent/90 disabled:opacity-50 text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-accent/30 text-lg mt-4"
              >
                {isSubmitting ? "Locking it in..." : "Lock it in"}
              </motion.button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CreateTaskModal;
