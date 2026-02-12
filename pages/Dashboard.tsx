
import React, { useState, useEffect } from 'react';
import { Task, TaskStatus } from '../types';
import { getTasks, getUser, createTask, submitProof } from '../lib/api';
import TaskItem from '../components/TaskItem';
import TaskDetail from '../components/TaskDetail';
import CreateTaskModal from '../components/CreateTaskModal';
import { Plus, Filter, BarChart3, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';

const Dashboard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<TaskStatus | 'ALL'>('ALL');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const user = getUser();

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    setLoading(true);
    const data = await getTasks();
    setTasks(data);
    setLoading(false);
  };

  const handleCreateTask = async (taskData: any) => {
    const newTask = await createTask(taskData);
    setTasks(prev => [newTask, ...prev]);
  };

  const handleSubmitProof = async (taskId: string, proof: string) => {
    const updatedTask = await submitProof(taskId, proof);
    setTasks(prev => prev.map(t => t.id === taskId ? updatedTask : t));
    setSelectedTask(updatedTask);
  };

  const filteredTasks = tasks
    .filter(t => activeFilter === 'ALL' || t.status === activeFilter)
    .sort((a, b) => {
      if (a.status === TaskStatus.OVERDUE && b.status !== TaskStatus.OVERDUE) return -1;
      if (a.status !== TaskStatus.OVERDUE && b.status === TaskStatus.OVERDUE) return 1;
      return a.deadline.getTime() - b.deadline.getTime();
    });

  const stats = {
    today: tasks.filter(t => t.status === TaskStatus.PENDING || t.status === TaskStatus.OVERDUE).length,
    awaiting: tasks.filter(t => t.status === TaskStatus.SUBMITTED).length,
    completed: tasks.filter(t => t.status === TaskStatus.VERIFIED).length,
  };

  return (
    <div className="min-h-screen bg-background safe-top safe-pb-nav">
      <div className="max-w-3xl mx-auto px-6 pt-12 pb-24">
        {/* Mobile Header */}
        <header className="mb-10 flex justify-between items-start">
          <div className="space-y-1">
            <h1 className="text-3xl font-black tracking-tight leading-none">
              Hello, {user.firstName}
            </h1>
            <p className="text-zinc-500 font-medium text-sm">
              Today is {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center">
            <TrendingUp size={20} className="text-accent" />
          </div>
        </header>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-2xl p-4 flex flex-col gap-1">
             <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest leading-none">Due</span>
             <span className="text-xl font-bold">{stats.today}</span>
          </div>
          <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-2xl p-4 flex flex-col gap-1">
             <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest leading-none">Review</span>
             <span className="text-xl font-bold">{stats.awaiting}</span>
          </div>
          <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-2xl p-4 flex flex-col gap-1">
             <span className="text-[10px] font-black text-green-600/60 uppercase tracking-widest leading-none">Done</span>
             <span className="text-xl font-bold text-green-500">{stats.completed}</span>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar mb-6 pb-2">
          {['ALL', ...Object.values(TaskStatus)].map((status) => (
            <button
              key={status}
              onClick={() => setActiveFilter(status as any)}
              className={cn(
                "px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all border",
                activeFilter === status 
                  ? "bg-white text-black border-white" 
                  : "bg-transparent text-zinc-500 border-zinc-800 hover:border-zinc-700"
              )}
            >
              {status.toLowerCase()}
            </button>
          ))}
        </div>

        {/* Task List */}
        <div className="bg-card border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
          {loading ? (
            <div className="divide-y divide-zinc-800">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="p-6 space-y-3 animate-pulse">
                  <div className="h-5 bg-zinc-800/50 rounded-full w-3/4" />
                  <div className="h-3 bg-zinc-800/30 rounded-full w-1/4" />
                </div>
              ))}
            </div>
          ) : filteredTasks.length > 0 ? (
            <div className="divide-y divide-zinc-800">
              {filteredTasks.map((task) => (
                <TaskItem key={task.id} task={task} onClick={() => setSelectedTask(task)} />
              ))}
            </div>
          ) : (
            <div className="py-20 flex flex-col items-center text-center px-10">
              <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mb-6 border border-zinc-800">
                <Plus size={24} className="text-zinc-700" />
              </div>
              <h3 className="text-lg font-bold mb-1 tracking-tight">Zero Commitments</h3>
              <p className="text-zinc-500 text-sm leading-relaxed mb-8">
                You currently have no tasks in this category. Use the plus icon below to commit to something.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Floating Action Button (Integrated with bottom nav logic) */}
      <div className="fixed bottom-24 right-6 md:right-12 z-50">
        <motion.button 
          whileTap={{ scale: 0.92 }}
          onClick={() => setIsCreateModalOpen(true)}
          className="w-14 h-14 md:w-16 md:h-16 bg-accent rounded-full flex items-center justify-center text-white shadow-2xl shadow-accent/40 border-4 border-background"
        >
          <Plus size={32} strokeWidth={3} />
        </motion.button>
      </div>

      <AnimatePresence>
        {selectedTask && (
          <TaskDetail 
            task={selectedTask} 
            onClose={() => setSelectedTask(null)} 
            onSubmitProof={handleSubmitProof}
          />
        )}
      </AnimatePresence>

      <CreateTaskModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
        onCreate={handleCreateTask}
      />
    </div>
  );
};

export default Dashboard;
