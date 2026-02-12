
import { Task, TaskStatus, ProofType, User } from '../types';

const MOCK_USER: User = {
  id: 'usr_1',
  firstName: 'Mason',
  email: 'mason@lockd.app'
};

const getRelativeDate = (hours: number = 0, days: number = 0) => {
  const date = new Date();
  date.setHours(date.getHours() + hours);
  date.setDate(date.getDate() + days);
  return date;
};

let MOCK_TASKS: Task[] = [
  {
    id: '1',
    title: "Finish econ problem set 4",
    description: "Complete all questions in the chapter 4 workbook and show work for the final derivatives.",
    proofType: ProofType.FILE,
    deadline: getRelativeDate(3),
    status: TaskStatus.PENDING
  },
  {
    id: '2',
    title: "Run 3 miles",
    description: "Go for a run around the park. Must show GPS tracking and pace.",
    proofType: ProofType.PHOTO,
    deadline: getRelativeDate(-24),
    status: TaskStatus.OVERDUE
  },
  {
    id: '3',
    title: "Push feature branch to GitHub",
    description: "Finalize the auth implementation and push to the origin/auth-fix branch.",
    proofType: ProofType.GITHUB,
    deadline: getRelativeDate(42),
    status: TaskStatus.PENDING
  },
  {
    id: '4',
    title: "Read chapters 5-7 of macro textbook",
    description: "Summary of key takeaways from the Keynesian model sections.",
    proofType: ProofType.TEXT,
    deadline: getRelativeDate(0, 2),
    status: TaskStatus.PENDING
  },
  {
    id: '5',
    title: "Complete Figma wireframes for group project",
    description: "Finish high-fidelity prototypes for the checkout flow.",
    proofType: ProofType.LINK,
    deadline: getRelativeDate(-6),
    status: TaskStatus.SUBMITTED
  },
  {
    id: '6',
    title: "Write cover letter for WWT internship",
    description: "Draft a personalized cover letter highlighting React and Tailwind experience.",
    proofType: ProofType.FILE,
    deadline: getRelativeDate(-72),
    status: TaskStatus.VERIFIED,
    aiFeedback: "Formatting looks professional and keywords match the job description perfectly."
  },
  {
    id: '7',
    title: "Film 30-second pitch video",
    description: "Record a quick elevator pitch for the venture competition.",
    proofType: ProofType.FILE,
    deadline: getRelativeDate(-24),
    status: TaskStatus.REJECTED,
    aiFeedback: "Submitted file is a screenshot, not a video recording of a pitch."
  },
  {
    id: '8',
    title: "Complete 50 LeetCode easy problems",
    description: "Keep that streak alive. Focus on Array and String problems.",
    proofType: ProofType.LINK,
    deadline: getRelativeDate(0, 14),
    status: TaskStatus.PENDING
  }
];

export const getTasks = async (): Promise<Task[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));
  return [...MOCK_TASKS];
};

export const createTask = async (task: Omit<Task, 'id' | 'status'>): Promise<Task> => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  const newTask: Task = {
    ...task,
    id: Math.random().toString(36).substr(2, 9),
    status: TaskStatus.PENDING
  };
  MOCK_TASKS = [newTask, ...MOCK_TASKS];
  return newTask;
};

export const submitProof = async (taskId: string, proof: string): Promise<Task> => {
  await new Promise(resolve => setTimeout(resolve, 1500));
  const index = MOCK_TASKS.findIndex(t => t.id === taskId);
  if (index === -1) throw new Error("Task not found");
  
  MOCK_TASKS[index] = {
    ...MOCK_TASKS[index],
    status: TaskStatus.SUBMITTED,
    submittedProof: proof
  };
  return MOCK_TASKS[index];
};

export const getUser = (): User => MOCK_USER;
