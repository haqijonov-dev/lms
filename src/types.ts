export type Role = 'employee' | 'manager' | 'admin';
export type Lang = 'ru' | 'uz';

export type L = { ru: string; uz: string };
export type LArr = { ru: string[]; uz: string[] };

export const loc = (s: L, lang: Lang): string => s[lang];
export const locArr = (s: LArr, lang: Lang): string[] => s[lang];

export interface User {
  id: string;
  fullName: L;
  email: string;
  avatarColor: string;
  initials: string;
  position: L;
  department: L;
  role: Role;
  hiredAt: string;
}

export type CourseStatus =
  | 'required'
  | 'assigned'
  | 'recommended'
  | 'completed'
  | 'overdue'
  | 'in_progress';

export type LessonType = 'video' | 'text' | 'quiz' | 'scorm';

export interface Lesson {
  id: string;
  title: L;
  type: LessonType;
  durationMin: number;
  completed?: boolean;
}

export interface Module {
  id: string;
  title: L;
  status?: 'draft' | 'processing' | 'published';
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: L;
  shortDescription: L;
  description: L;
  cover: string;
  category: L;
  tags: LArr;
  modulesCount: number;
  lessonsCount: number;
  durationHours: number;
  status: CourseStatus;
  progressPct: number;
  deadline?: string;
  isMandatory: boolean;
  isExam?: boolean;
  score?: number;
  completedAt?: string;
  authorName: L;
  modules: Module[];
  enrolled: number;
  rating: number;
}

export interface Department {
  id: string;
  name: L;
  parentId?: string;
  headcount: number;
  completionPct: number;
}

export interface AssignmentRow {
  courseId: string;
  courseTitle: L;
  isMandatory: boolean;
  isExam?: boolean;
  progressPct: number;
  score?: number;
  completedAt?: string;
  deadline?: string;
  status: 'done' | 'in_progress' | 'overdue' | 'assigned' | 'retake';
}

export interface Employee {
  id: string;
  fullName: L;
  initials: string;
  avatarColor: string;
  department: L;
  position: L;
  experience: L;
  email: string;
  mandatoryCompleted: number;
  mandatoryTotal: number;
  assignedTotal: number;
  completedTotal: number;
  averageScore: number;
  assignments: AssignmentRow[];
}

export type QuestionType =
  | 'multiple_choice'
  | 'multiple_answer'
  | 'fill_blank'
  | 'linear_scale'
  | 'free_form'
  | 'upload_file';

export interface Question {
  id: string;
  type: QuestionType;
  title: L;
  options?: LArr;
  correctIndex?: number;
  correctIndexes?: number[];
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface ImportedFile {
  id: string;
  name: string;
  sizeKB: number;
  status: 'uploading' | 'ready' | 'parsed';
}

export interface KpiPoint {
  label: string;
  value: number | string;
  delta?: string;
  tone?: 'neutral' | 'good' | 'warn' | 'bad';
  hint?: string;
}
