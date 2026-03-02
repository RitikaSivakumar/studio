
"use client";

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useStore, UserRole, UserProfile } from '@/lib/store';
import { useRouter } from 'next/navigation';
import AstroVisual from './AstroVisual';
import { toast } from '@/hooks/use-toast';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  role: UserRole;
}

// Pre-defined credentials for testing/demo
const PREDEFINED_USERS = [
  { email: 'user@sugam.com', password: 'password123', role: 'USER', name: 'Alex' },
  { email: 'doctor1@gmail.com', password: 'doctor1', role: 'DOCTOR', name: 'Dr. Sarah Mitchell' },
  { email: 'doctor2@gmail.com', password: 'doctor2', role: 'DOCTOR', name: 'Dr. James Wilson' },
  { email: 'doctor3@gmail.com', password: 'doctor3', role: 'DOCTOR', name: 'Dr. Emily Chen' },
  { email: 'ngo@gmail.com', password: 'ngo', role: 'NGO', name: 'Wellness NGO' },
];

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const { setUser, registerUser, registeredUsers } = useStore();
  const router = useRouter();
  const [step, setStep] = useState<'AUTH' | 'ASTRO'>('AUTH');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    dob: '',
    gender: 'Other' as any,
    category: 'Student' as any,
    maternal_support: false,
  });

  const calculateAge = (dob: string) => {
    if (!dob) return 0;
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;
    return age;
  };

  const handleSubmit = (e: React.FormEvent, type: 'LOGIN' | 'REGISTER') => {
    e.preventDefault();
    
    if (type === 'LOGIN') {
      // Check predefined users first
      const predefined = PREDEFINED_USERS.find(u => u.email === formData.email && u.password === formData.password);
      // Then check newly registered users in the store
      const registered = registeredUsers.find(u => u.email === formData.email && u.password === formData.password);
      
      const found = predefined || registered;
      
      if (found) {
        const mockUser: UserProfile = {
          id: 'id' in found ? (found as any).id : Math.random().toString(36).substr(2, 9),
          name: found.name,
          email: found.email,
          anonymous_id: 'anonymous_id' in found ? (found as any).anonymous_id : `Sugam-${Math.floor(1000 + Math.random() * 9000)}`,
          age: 'age' in found ? (found as any).age : 25,
          gender: 'gender' in found ? (found as any).gender : 'Other',
          category: 'category' in found ? (found as any).category : 'Student',
          maternal_support: 'maternal_support' in found ? (found as any).maternal_support : false,
          role: found.role as UserRole,
        };
        setUser(mockUser);
        onClose();
        router.push(`/dashboard/${found.role.toLowerCase()}`);
        return;
      } else {
        toast({
          variant: 'destructive',
          title: 'Authentication Failed',
          description: 'Invalid email or password. Use demo IDs or register a new account.',
        });
        return;
      }
    }

    // Default registration logic for new users
    const newUser: UserProfile = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name || 'User Name',
      email: formData.email,
      password: formData.password, // Saved for simulated login
      anonymous_id: `Sugam-${Math.floor(1000 + Math.random() * 9000)}`,
      age: calculateAge(formData.dob),
      gender: formData.gender,
      category: formData.category,
      maternal_support: formData.maternal_support,
      role: 'USER',
    };

    registerUser(newUser); // Save to simulated database
    setStep('ASTRO');
    setTimeout(() => {
      setUser(newUser);
      router.push('/dashboard/user');
    }, 5000);
  };

  if (step === 'ASTRO') {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-2xl bg-slate-950 border-none">
          <AstroVisual />
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] glass-card border-primary/20 bg-[#020817]">
        <DialogHeader>
          <DialogTitle className="text-3xl font-black font-headline text-white tracking-tight">Sugam Access</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Your secure, private gateway to wellness. Log in to return to your sanctuary.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-white/5 border border-white/10 p-1 rounded-xl h-12">
            <TabsTrigger value="login" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white font-bold">Login</TabsTrigger>
            <TabsTrigger value="register" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white font-bold">Register</TabsTrigger>
          </TabsList>

          <TabsContent value="login" className="animate-in fade-in duration-500">
            <form onSubmit={(e) => handleSubmit(e, 'LOGIN')} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-white/70 font-bold uppercase text-[10px] tracking-widest">Email address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="user@sugam.com" 
                  required 
                  className="bg-white/5 border-white/10 h-12 rounded-xl focus:ring-primary text-white"
                  onChange={(e) => setFormData({...formData, email: e.target.value})} 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-white/70 font-bold uppercase text-[10px] tracking-widest">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  required 
                  className="bg-white/5 border-white/10 h-12 rounded-xl focus:ring-primary text-white"
                  onChange={(e) => setFormData({...formData, password: e.target.value})} 
                />
              </div>
              <Button type="submit" className="w-full rounded-2xl h-14 font-black text-lg bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 text-white">Enter Sanctuary</Button>
              
              <div className="mt-6 p-4 rounded-2xl bg-primary/5 border border-primary/10">
                <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-3 text-center">Quick Demo Access</p>
                <div className="grid grid-cols-1 gap-2 text-[10px] text-muted-foreground">
                  <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg">
                    <span className="font-bold text-white/80">NGO Portal</span>
                    <span>ngo@gmail.com / ngo</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg">
                    <span className="font-bold text-white/80">Doctor Portal</span>
                    <span>doctor1@gmail.com / doctor1</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg">
                    <span className="font-bold text-white/80">User Demo</span>
                    <span>user@sugam.com / password123</span>
                  </div>
                </div>
              </div>
            </form>
          </TabsContent>

          <TabsContent value="register" className="animate-in fade-in duration-500">
            <form onSubmit={(e) => handleSubmit(e, 'REGISTER')} className="space-y-4 py-4 max-h-[60vh] overflow-y-auto px-1 custom-scrollbar">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-white/70 font-bold uppercase text-[10px] tracking-widest">Full Name</Label>
                <Input id="name" placeholder="John Doe" required className="bg-white/5 border-white/10 h-12 rounded-xl text-white" onChange={(e) => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="reg-email" className="text-white/70 font-bold uppercase text-[10px] tracking-widest">Email</Label>
                <Input id="reg-email" type="email" placeholder="name@example.com" required className="bg-white/5 border-white/10 h-12 rounded-xl text-white" onChange={(e) => setFormData({...formData, email: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="reg-pass" className="text-white/70 font-bold uppercase text-[10px] tracking-widest">Create Password</Label>
                <Input id="reg-pass" type="password" placeholder="••••••••" required className="bg-white/5 border-white/10 h-12 rounded-xl text-white" onChange={(e) => setFormData({...formData, password: e.target.value})} />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dob" className="text-white/70 font-bold uppercase text-[10px] tracking-widest">Date of Birth</Label>
                  <Input id="dob" type="date" required className="bg-white/5 border-white/10 h-12 rounded-xl text-white" onChange={(e) => setFormData({...formData, dob: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender" className="text-white/70 font-bold uppercase text-[10px] tracking-widest">Gender</Label>
                  <Select value={formData.gender} onValueChange={(val) => setFormData({...formData, gender: val})}>
                    <SelectTrigger id="gender" className="bg-white/5 border-white/10 h-12 rounded-xl text-white">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent className="glass-card border-white/10 bg-[#0f172a] text-white">
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="category" className="text-white/70 font-bold uppercase text-[10px] tracking-widest">Category</Label>
                <Select value={formData.category} onValueChange={(val) => setFormData({...formData, category: val})}>
                  <SelectTrigger id="category" className="bg-white/5 border-white/10 h-12 rounded-xl text-white">
                    <SelectValue placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent className="glass-card border-white/10 bg-[#0f172a] text-white">
                    <SelectItem value="Student">Student</SelectItem>
                    <SelectItem value="Employee">Employee</SelectItem>
                    <SelectItem value="Senior Citizen">Senior Citizen</SelectItem>
                    <SelectItem value="Homemaker">Homemaker</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <Checkbox id="maternal" checked={formData.maternal_support} onCheckedChange={(checked) => setFormData({...formData, maternal_support: !!checked})} />
                <Label htmlFor="maternal" className="text-sm font-medium text-white/70 cursor-pointer">Require Maternal Support Portal?</Label>
              </div>

              <Button type="submit" className="w-full rounded-2xl h-14 font-black text-lg bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 mt-4 text-white">Create Account</Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
