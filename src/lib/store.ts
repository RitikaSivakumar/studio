
"use client";

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'USER' | 'DOCTOR' | 'NGO';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  anonymous_id: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  category: 'Student' | 'Employee' | 'Senior Citizen' | 'Homemaker';
  maternal_support: boolean;
  role: UserRole;
}

export interface Assessment {
  user_id: string;
  type: 'PHQ-9' | 'GAD-7';
  score: number;
  severity: string;
  date: string;
}

export interface DiaryEntry {
  id: string;
  user_id: string;
  entry: string;
  mood: string;
  date: string;
}

export interface Appointment {
  id: string;
  user_id: string;
  doctor_id: string;
  time_slot: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
}

export interface CommunityPost {
  id: string;
  anonymous_id: string;
  title: string;
  content: string;
  timestamp: string;
}

interface AppState {
  user: UserProfile | null;
  assessments: Assessment[];
  diary: DiaryEntry[];
  appointments: Appointment[];
  communityPosts: CommunityPost[];
  
  setUser: (user: UserProfile | null) => void;
  addAssessment: (a: Assessment) => void;
  addDiaryEntry: (e: DiaryEntry) => void;
  addAppointment: (app: Appointment) => void;
  updateAppointment: (id: string, status: 'ACCEPTED' | 'REJECTED') => void;
  addPost: (p: CommunityPost) => void;
}

// Simple in-memory mock store
const useStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      assessments: [],
      diary: [],
      appointments: [],
      communityPosts: [
        { id: '1', anonymous_id: 'User-99', title: 'Feeling overwhelmed', content: 'Lately exams are stressing me out...', timestamp: new Date().toISOString() },
        { id: '2', anonymous_id: 'User-42', title: 'New job anxiety', content: 'Starting a new role tomorrow and I can\'t sleep.', timestamp: new Date().toISOString() }
      ],
      setUser: (user) => set({ user }),
      addAssessment: (a) => set((state) => ({ assessments: [a, ...state.assessments] })),
      addDiaryEntry: (e) => set((state) => ({ diary: [e, ...state.diary] })),
      addAppointment: (app) => set((state) => ({ appointments: [...state.appointments, app] })),
      updateAppointment: (id, status) => set((state) => ({
        appointments: state.appointments.map(a => a.id === id ? { ...a, status } : a)
      })),
      addPost: (p) => set((state) => ({ communityPosts: [p, ...state.communityPosts] })),
    }),
    { name: 'zenith-mind-storage' }
  )
);

export { useStore };
