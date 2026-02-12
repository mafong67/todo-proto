
import React, { useState } from 'react';
import { Task, TaskStatus, ProofType } from '../types';
import { formatRelativeTime, cn } from '../lib/utils';
import TaskBadge from './TaskBadge';
import { X, Upload, Link as LinkIcon, Github, AlignLeft, Camera, RefreshCcw, Clock, Check, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface TaskDetailProps {
  task: Task;
  onClose: () => void;
  onSubmitProof: (taskId: string, proof: string) => void;
}

const TaskDetail: React.FC<TaskDetailProps> = ({ task, onClose, onSubmitProof }) => {
  const [proofValue, setProofValue] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!proofValue && task.proofType !== ProofType.PHOTO) return;
    setIsSubmitting(true);
    await onSubmitProof(task.id, proofValue || 'file_uploaded');
    setIsSubmitting(false);
  };

  const renderProofInput = () => {
    switch (task.proofType) {
      case ProofType.GITHUB:
      case ProofType.LINK:
        return (
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Submission URL</label>
            <div className="relative">
              {task.proofType === ProofType.GITHUB ? 
                <Github className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} /> : 
                <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
              }
              <input 
                type="url" 
                placeholder="https://..."
                className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-accent/50 outline-none transition-all text-base"
                value={proofValue}
                onChange={(e) => setProofValue(e.target.value)}
              />
            </div>
          </div>
        );
      case ProofType.TEXT:
        return (
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Verification Text</label>
            <textarea 
              placeholder="Explain why this task should be verified..."
              className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-5 h-40 focus:ring-2 focus:ring-accent/50 outline-none transition-all text-base resize-none"
              value={proofValue}
              onChange={(e) => setProofValue(e.target.value)}
            />
          </div>
        );
      case ProofType.PHOTO:
      case ProofType.FILE:
        return (
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Evidence Upload</label>
            <div 
              className="w-full border-2 border-dashed border-zinc-800 rounded-[24px] p-10 flex flex-col items-center justify-center gap-4 hover:border-accent/40 hover:bg-accent/5 transition-all cursor-pointer group"
              onClick={() => setProofValue('mock_file_uploaded')}
            >
              <div className="w-14 h-14 rounded-full bg-zinc-900 flex items-center justify-center group-hover:scale-110 transition-transform border border-zinc-800">
                {task.proofType === ProofType.PHOTO ? <Camera size={24} className="text-zinc-400" /> : <Upload size={24} className="text-zinc-400" />}
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-zinc-300">
                  {proofValue ? 'File Ready' : 'Select Evidence'}
                </p>
                <p className="text-xs text-zinc-500 mt-1">
                  {proofValue ? 'image_proof.jpg' : 'Tap to browse or take photo'}
                </p>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex justify-end"
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md hidden md:block" onClick={onClose} />
      
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 220 }}
        className="relative w-full md:max-w-lg bg-background md:bg-card h-full flex flex-col border-l border-zinc-800 safe-top"
      >
        {/* Header */}
        <div className="flex items-center gap-4 px-6 py-4 border-b border-zinc-800">
          <button onClick={onClose} className="p-2 -ml-2 hover:bg-zinc-800 rounded-full transition-colors text-zinc-400">
            <ArrowLeft size={24} />
          </button>
          <div className="flex-1">
            <h2 className="text-sm font-black uppercase tracking-widest opacity-50">Task Details</h2>
          </div>
          <TaskBadge status={task.status} />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-10 pb-20">
          <div className="space-y-3">
            <h1 className="text-3xl font-black leading-tight tracking-tight">{task.title}</h1>
            <div className="flex items-center gap-2">
               <Clock size={16} className={task.status === TaskStatus.OVERDUE ? "text-red-500" : "text-zinc-500"} />
               <p className={cn(
                "text-sm font-bold",
                task.status === TaskStatus.OVERDUE ? "text-red-500" : "text-zinc-500"
              )}>
                {formatRelativeTime(task.deadline)}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-zinc-500">
              <AlignLeft size={16} />
              <span className="text-[10px] font-black uppercase tracking-widest">The Assignment</span>
            </div>
            <p className="text-zinc-300 leading-relaxed text-base">
              {task.description}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {(task.status === TaskStatus.PENDING || task.status === TaskStatus.OVERDUE || task.status === TaskStatus.REJECTED) && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8 pt-4"
              >
                {task.status === TaskStatus.REJECTED && task.aiFeedback && (
                  <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-5 space-y-2">
                    <p className="text-[10px] font-black text-red-500 uppercase tracking-widest">AI Feedback — Rejection</p>
                    <p className="text-sm text-red-400 leading-relaxed">"{task.aiFeedback}"</p>
                  </div>
                )}

                <div className="space-y-6">
                  {renderProofInput()}
                  <motion.button 
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSubmit}
                    disabled={isSubmitting || (!proofValue && task.proofType !== ProofType.PHOTO)}
                    className="w-full bg-accent hover:bg-accent/90 disabled:opacity-50 text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-accent/30 flex items-center justify-center gap-3 text-lg"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCcw size={20} className="animate-spin" />
                        Verifying...
                      </>
                    ) : 'Submit Verification'}
                  </motion.button>
                </div>
              </motion.div>
            )}

            {task.status === TaskStatus.SUBMITTED && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="pt-12 flex flex-col items-center text-center space-y-6"
              >
                <div className="w-20 h-20 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
                  <motion.div 
                    animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }} 
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    <RefreshCcw size={32} className="text-amber-500" />
                  </motion.div>
                </div>
                <div className="space-y-2">
                  <h3 className="font-black text-xl tracking-tight">Under Review</h3>
                  <p className="text-sm text-zinc-500 max-w-[260px] mx-auto">Lockd AI is scrutinizing your submission. You'll receive a push notification soon.</p>
                </div>
              </motion.div>
            )}

            {task.status === TaskStatus.VERIFIED && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="bg-green-500/10 border border-green-500/20 rounded-3xl p-6 flex flex-col gap-4">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-green-500/20">
                    <Check size={24} strokeWidth={4} />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-black text-xl text-green-500 tracking-tight">Integrity Maintained.</h4>
                    {task.aiFeedback && (
                      <p className="text-sm text-green-400/80 leading-relaxed italic border-l-2 border-green-500/30 pl-4 py-1">
                        "{task.aiFeedback}"
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default TaskDetail;
