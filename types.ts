
export enum TaskStatus {
  PENDING = 'PENDING',
  SUBMITTED = 'SUBMITTED',
  VERIFIED = 'VERIFIED',
  OVERDUE = 'OVERDUE',
  REJECTED = 'REJECTED'
}

export enum ProofType {
  PHOTO = 'PHOTO',
  FILE = 'FILE',
  LINK = 'LINK',
  GITHUB = 'GITHUB',
  TEXT = 'TEXT'
}

export interface Task {
  id: string;
  title: string;
  description: string;
  proofType: ProofType;
  deadline: Date;
  status: TaskStatus;
  aiFeedback?: string;
  submittedProof?: string;
}

export interface User {
  id: string;
  firstName: string;
  email: string;
}

export interface AuthResponse {
  user: User | null;
  error?: string;
}
