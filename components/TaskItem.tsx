
import React from 'react';
import { Task } from '../types';
import { formatRelativeTime, cn } from '../lib/utils';
import TaskBadge from './TaskBadge';
import { motion } from 'framer-motion';
import { ChevronRight, Calendar } from 'lucide-react';

interface TaskItemProps {
  task: Task;
  onClick: () => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onClick }) => {
  const isOverdue = task.status === 'OVERDUE';

  return (
    <motion.div 
      whileTap={{ backgroundColor: '#1C1C1E', scale: 0.99 }}
      className="group relative flex items-center gap-4 p-5 md:p-6 bg-card border-b border-zinc-800 cursor-pointer transition-colors active:transition-none last:border-0"
      onClick={onClick}
    >
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2.5 mb-2">
          <h3 className="text-base font-bold text-white tracking-tight truncate max-w-[80%]">
            {task.title}
          </h3>
          <TaskBadge status={task.status} className="scale-90 origin-left" />
        </div>
        <div className="flex items-center gap-2">
          <Calendar size={12} className={cn(isOverdue ? "text-red-500" : "text-zinc-600")} />
          <p className={cn(
            "text-[12px] font-bold uppercase tracking-widest",
            isOverdue ? "text-red-500/90" : "text-zinc-500"
          )}>
            {formatRelativeTime(task.deadline)}
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <div className="hidden sm:flex flex-col items-end mr-2">
          <span className="text-[9px] text-zinc-600 font-black uppercase tracking-widest">Proof</span>
          <span className="text-xs text-zinc-400 font-medium">{task.proofType}</span>
        </div>
        <ChevronRight size={20} className="text-zinc-700" />
      </div>

      {/* Interactive indicator */}
      <div className={cn(
        "absolute inset-y-0 left-0 w-1 transition-opacity",
        isOverdue ? "bg-red-500" : "bg-accent opacity-0 group-active:opacity-100"
      )} />
    </motion.div>
  );
};

export default TaskItem;
