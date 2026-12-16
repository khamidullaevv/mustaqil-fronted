export interface User {
  user_id: number;
  username: string;
  current_streak: number;
  last_activity_date: string;
  subscription_plan: string;
}

export interface AuthResponse {
  token: string;
  user_id: number;
  username: string;
}

export interface Subject {
  id: number;
  name: string;
  slug: string;
  description: string;
  topic_count: number;
}

export interface Topic {
  id: number;
  name: string;
  order: number;
  question_count: number;
}

export interface AnswerOption {
  id: number;
  text: string;
  is_correct?: boolean;
}

export interface Question {
  id: number;
  text: string;
  difficulty: string;
  topic_name: string;
  subject_name: string;
  options: AnswerOption[];
}

export interface DailyTask {
  id: number;
  date: string;
  completed: boolean;
  created_at: string;
  question: Question | null;
}

export interface TaskCompleteResponse {
  completed: boolean;
  is_correct: boolean;
  current_streak: number;
}

export interface ProgressSubject {
  subject_id: number;
  subject_name: string;
  total_attempts: number;
  correct_attempts: number;
  accuracy: number;
  weak_topics: string[];
}

export interface ProgressResponse {
  subjects: ProgressSubject[];
  total_attempts: number;
  total_correct: number;
  overall_accuracy: number;
}

export interface LeaderboardEntry {
  username: string;
  current_streak: number;
  rank: number;
}
