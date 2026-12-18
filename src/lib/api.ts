import { getToken } from './auth';
import type {
  AnswerOption,
  AuthResponse,
  DailyTask,
  LeaderboardEntry,
  ProgressResponse,
  ProgressSubject,
  Question,
  Subject,
  TaskCompleteResponse,
  Topic,
  User,
} from './types';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || '';

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Token ${token}` } : {}),
    ...init.headers,
  };

  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers,
  });

  if (!res.ok) {
    let message = `HTTP ${res.status}`;
    try {
      const body = (await res.json()) as {
        error?: string;
        detail?: string;
      };
      message = body.error || body.detail || message;
    } catch {
      // Ignore non-JSON error bodies.
    }
    throw new Error(message);
  }

  return (await res.json()) as T;
}

export interface RegisterInput {
  username: string;
  password: string;
  email?: string;
}

export interface LoginInput {
  username: string;
  password: string;
}

export interface CompleteTaskInput {
  selected_option_id?: number;
}

export async function register(input: RegisterInput): Promise<AuthResponse> {
  return request<AuthResponse>('/api/auth/register/', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function login(input: LoginInput): Promise<AuthResponse> {
  return request<AuthResponse>('/api/auth/login/', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function getMe(): Promise<User> {
  return request<User>('/api/auth/me/');
}

export async function getTodayTask(): Promise<DailyTask> {
  return request<DailyTask>('/api/tasks/today/');
}

export async function completeTask(
  input: CompleteTaskInput,
): Promise<TaskCompleteResponse> {
  return request<TaskCompleteResponse>('/api/tasks/complete/', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function getSubjects(): Promise<{ subjects: Subject[] }> {
  return request<{ subjects: Subject[] }>('/api/subjects/');
}

export async function getTopics(slug: string): Promise<{ topics: Topic[] }> {
  return request<{ topics: Topic[] }>(
    `/api/subjects/${encodeURIComponent(slug)}/topics/`,
  );
}

export async function selectSubject(slug: string): Promise<{
  selected: string;
  name: string;
}> {
  return request<{ selected: string; name: string }>(
    `/api/subjects/${encodeURIComponent(slug)}/select/`,
    { method: 'POST' },
  );
}

export async function getProgress(): Promise<ProgressResponse> {
  return request<ProgressResponse>('/api/progress/');
}

export async function getProgressBySubject(slug: string): Promise<{
  subject_id: number;
  subject_name: string;
  total_attempts: number;
  correct_attempts: number;
  accuracy: number;
  topics: {
    topic_id: number;
    topic_name: string;
    attempts: number;
    correct: number;
    accuracy: number;
  }[];
}> {
  return request(
    `/api/progress/${encodeURIComponent(slug)}/`,
  );
}

export async function getLeaderboard(): Promise<{
  top: LeaderboardEntry[];
  my_rank: number;
}> {
  return request<{ top: LeaderboardEntry[]; my_rank: number }>(
    '/api/leaderboard/',
  );
}

export async function getHealth(): Promise<{ status: string }> {
  return request<{ status: string }>('/api/health/');
}

export type {
  AnswerOption,
  AuthResponse,
  DailyTask,
  LeaderboardEntry,
  ProgressResponse,
  ProgressSubject,
  Question,
  Subject,
  TaskCompleteResponse,
  Topic,
  User,
};
