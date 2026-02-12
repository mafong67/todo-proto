
import React from 'react';
import { TaskStatus } from '../types';
import { cn } from '../lib/utils';
import { Check, Clock, AlertCircle, RefreshCcw, Send } from 'lucide-react';

interface TaskBadgeProps {
  status: TaskStatus;
  className?: string;
}

const TaskBadge: React.FC<TaskBadgeProps> = ({ status, className }) => {
  const config = {
    [TaskStatus.PENDING]: {
      label: 'Pending',
      icon: Clock,
      classes: 'bg-zinc-800 text-zinc-400 border-zinc-700'
    },
    [TaskStatus.SUBMITTED]: {
      label: 'Submitted',
      icon: Send,
      classes: 'bg-amber-500/10 text-amber-500 border-amber-500/20'
    },
    [TaskStatus.VERIFIED]: {
      label: 'Verified',
      icon: Check,
      classes: 'bg-green-500/10 text-green-500 border-green-500/20'
    },
    [TaskStatus.OVERDUE]: {
      label: 'Overdue',
      icon: AlertCircle,
      classes: 'bg-red-500/10 text-red-500 border-red-500/20'
    },
    [TaskStatus.REJECTED]: {
      label: 'Rejected',
      icon: RefreshCcw,
      classes: 'bg-red-500/10 text-red-500 border-red-500/20 border-dashed'
    }
  };

  const { label, icon: Icon, classes } = config[status];

  return (
    <div className={cn(
      "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium border transition-colors",
      classes,
      className
    )}>
      <Icon size={12} strokeWidth={2.5} />
      {label}
    </div>
  );
};

export default TaskBadge;
