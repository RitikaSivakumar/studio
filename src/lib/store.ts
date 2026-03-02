
"use client";

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'USER' | 'DOCTOR' | 'NGO';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  password?: string; // Stored for simulated login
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

export interface ActiveCall {
  id: string;
  doctorId: string;
  userId: string;
  status: 'CALLING' | 'CONNECTED' | 'ENDED';
}

export interface RoutineTask {
  id: string;
  title: string;
  completed: boolean;
  day: number;
}

export interface Medication {
  id: string;
  name: string;
  time: string;
  taken: boolean;
}

interface AppState {
  user: UserProfile | null;
  registeredUsers: UserProfile[]; // Simulated user database
  assessments: Assessment[];
  diary: DiaryEntry[];
  appointments: Appointment[];
  communityPosts: CommunityPost[];
  activeCall: ActiveCall | null;
  routines: RoutineTask[];
  medications: Medication[];
  
  setUser: (user: UserProfile | null) => void;
  registerUser: (user: UserProfile) => void;
  addAssessment: (a: Assessment) => void;
  addDiaryEntry: (e: DiaryEntry) => void;
  addAppointment: (app: Appointment) => void;
  updateAppointment: (id: string, status: 'ACCEPTED' | 'REJECTED') => void;
  addPost: (p: CommunityPost) => void;
  setActiveCall: (call: ActiveCall | null) => void;
  toggleRoutine: (id: string) => void;
  addMedication: (m: Medication) => void;
  toggleMedication: (id: string) => void;
}

const useStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      registeredUsers: [],
      assessments: [],
      diary: [],
      appointments: [],
      activeCall: null,
      routines: [
        { id: 'r1', title: '5-Minute Morning Meditation', completed: false, day: 1 },
        { id: 'r2', title: 'Digital Detox Hour', completed: false, day: 1 },
        { id: 'r3', title: 'Gratitude Journaling', completed: false, day: 1 }
      ],
      medications: [],
      communityPosts: [
        { id: '1', anonymous_id: 'Sugam-9921', title: 'Feeling overwhelmed', content: 'Lately exams are stressing me out. Anyone else feel the pressure?', timestamp: new Date().toISOString() },
        { id: '2', anonymous_id: 'Sugam-4281', title: 'New role anxiety', content: 'Starting as a lead tomorrow. Imposter syndrome is hitting hard.', timestamp: new Date().toISOString() }
      ],
      setUser: (user) => set({ user }),
      registerUser: (newUser) => set((state) => ({
        registeredUsers: [...state.registeredUsers, newUser]
      })),
      addAssessment: (a) => set((state) => ({ assessments: [a, ...state.assessments] })),
      addDiaryEntry: (e) => set((state) => ({ diary: [e, ...state.diary] })),
      addAppointment: (app) => set((state) => ({ appointments: [...state.appointments, app] })),
      updateAppointment: (id, status) => set((state) => ({
        appointments: state.appointments.map(a => a.id === id ? { ...a, status } : a)
      })),
      addPost: (p) => set((state) => ({ communityPosts: [p, ...state.communityPosts] })),
      setActiveCall: (call) => set({ activeCall: call }),
      toggleRoutine: (id) => set((state) => ({
        routines: state.routines.map(r => r.id === id ? { ...r, completed: !r.completed } : r)
      })),
      addMedication: (m) => set((state) => ({ medications: [m, ...state.medications] })),
      toggleMedication: (id) => set((state) => ({
        medications: state.medications.map(m => m.id === id ? { ...m, taken: !m.taken } : m)
      })),
    }),
    { name: 'sugam-wellness-v2-storage-final' }
  )
);

export { useStore };
