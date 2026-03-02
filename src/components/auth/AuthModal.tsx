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
  { email: 'user@yugam.com', password: 'password123', role: 'USER', name: 'Alex' },
  { email: 'doctor1@gmail.com', password: 'doctor1', role: 'DOCTOR', name: 'Dr. Sarah Mitchell' },
  { email: 'doctor2@gmail.com', password: 'doctor2', role: 'DOCTOR', name: 'Dr. James Wilson' },
  { email: 'doctor3@gmail.com', password: 'doctor3', role: 'DOCTOR', name: 'Dr. Emily Chen' },
  { email: 'ngo@yugam.com', password: 'password123', role: 'NGO', name: 'Wellness NGO' },
];

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const { setUser } = useStore();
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
      const found = PREDEFINED_USERS.find(u => u.email === formData.email && u.password === formData.password);
      
      if (found) {
        const mockUser: UserProfile = {
          id: Math.random().toString(36).substr(2, 9),
          name: found.name,
          email: found.email,
          anonymous_id: `Yugam-${Math.floor(1000 + Math.random() * 9000)}`,
          age: 25,
          gender: 'Other',
          category: 'Student',
          maternal_support: false,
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
          description: 'Invalid email or password. Please try the pre-given credentials.',
        });
        return;
      }
    }

    // Default registration logic for new users (assigned as USER role)
    const mockUser: UserProfile = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name || 'User Name',
      email: formData.email,
      anonymous_id: `Yugam-${Math.floor(1000 + Math.random() * 9000)}`,
      age: calculateAge(formData.dob),
      gender: formData.gender,
      category: formData.category,
      maternal_support: formData.maternal_support,
      role: 'USER',
    };

    setStep('ASTRO');
    setTimeout(() => {
      setUser(mockUser);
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
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline text-primary">Welcome to Yugam</DialogTitle>
          <DialogDescription>
            Secure access for psychological wellness and community support.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="register">Register</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <form onSubmit={(e) => handleSubmit(e, 'LOGIN')} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="doctor1@gmail.com" 
                  required 
                  onChange={(e) => setFormData({...formData, email: e.target.value})} 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  required 
                  onChange={(e) => setFormData({...formData, password: e.target.value})} 
                />
              </div>
              <Button type="submit" className="w-full rounded-xl h-12">Enter Sanctuary</Button>
              <div className="text-[10px] text-center text-muted-foreground mt-4 space-y-1">
                <p>Doctor 1: doctor1@gmail.com / doctor1</p>
                <p>Doctor 2: doctor2@gmail.com / doctor2</p>
                <p>Doctor 3: doctor3@gmail.com / doctor3</p>
              </div>
            </form>
          </TabsContent>

          <TabsContent value="register">
            <form onSubmit={(e) => handleSubmit(e, 'REGISTER')} className="space-y-4 py-4 max-h-[60vh] overflow-y-auto px-1">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="John Doe" required onChange={(e) => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="reg-email">Email</Label>
                <Input id="reg-email" type="email" placeholder="name@example.com" required onChange={(e) => setFormData({...formData, email: e.target.value})} />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dob">Date of Birth</Label>
                  <Input id="dob" type="date" required onChange={(e) => setFormData({...formData, dob: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select value={formData.gender} onValueChange={(val) => setFormData({...formData, gender: val})}>
                    <SelectTrigger id="gender">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select value={formData.category} onValueChange={(val) => setFormData({...formData, category: val})}>
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Student">Student</SelectItem>
                    <SelectItem value="Employee">Employee</SelectItem>
                    <SelectItem value="Senior Citizen">Senior Citizen</SelectItem>
                    <SelectItem value="Homemaker">Homemaker</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <Checkbox id="maternal" checked={formData.maternal_support} onCheckedChange={(checked) => setFormData({...formData, maternal_support: !!checked})} />
                <Label htmlFor="maternal" className="text-sm font-normal">Need Maternal Support?</Label>
              </div>

              <Button type="submit" className="w-full rounded-xl h-12">Create Account</Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
