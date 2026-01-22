export interface Mentor {
  id: string;
  name: string;
  role: string;
  company: string;
  imageUrl: string;
  expertise: string[];
  bio: string;
  university: string;
  gradYear: string;
}

export enum MessageRole {
  USER = 'user',
  MODEL = 'model',
  SYSTEM = 'system'
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  text: string;
  timestamp: Date;
}

export enum AppRoute {
  HOME = '/',
  MENTORS = '/mentors',
  AI_COACH = '/ai-coach',
  RESUME_REVIEW = '/resume',
  LIVE_INTERVIEW = '/live-interview'
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
}