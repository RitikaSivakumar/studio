
"use client";

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useStore } from '@/lib/store';
import { Calendar, Clock, Star, ChevronRight, Check } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/navigation';

const MOCK_DOCTORS = [
  {
    id: 'doctor1',
    name: 'Dr. Sarah Mitchell',
    specialization: 'Clinical Psychologist',
    experience: '12 Years',
    image: 'https://picsum.photos/seed/doc1/400/400',
    slots: ['10:00 AM', '02:00 PM', '04:30 PM'],
    rating: 4.9
  },
  {
    id: 'doctor2',
    name: 'Dr. James Wilson',
    specialization: 'Cognitive Behavioral Therapist',
    experience: '8 Years',
    image: 'https://picsum.photos/seed/doc2/400/400',
    slots: ['11:30 AM', '03:00 PM'],
    rating: 4.8
  },
  {
    id: 'doctor3',
    name: 'Dr. Emily Chen',
    specialization: 'Child & Adolescent Specialist',
    experience: '15 Years',
    image: 'https://picsum.photos/seed/doc3/400/400',
    slots: ['09:00 AM', '01:00 PM', '05:00 PM'],
    rating: 5.0
  }
];

export default function DoctorBookingPage() {
  const { user, addAppointment } = useStore();
  const router = useRouter();
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [isConfirming, setIsConfirming] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && !user) {
      router.push('/');
    }
  }, [user, router, isMounted]);

  const handleBooking = () => {
    if (!selectedSlot || !user) return;
    
    addAppointment({
      id: Math.random().toString(36).substr(2, 9),
      user_id: user.id,
      doctor_id: selectedDoctor.id,
      time_slot: selectedSlot,
      status: 'PENDING'
    });

    setIsSuccess(true);
    setTimeout(() => {
      setIsConfirming(false);
      setIsSuccess(false);
      setSelectedDoctor(null);
      setSelectedSlot('');
    }, 2000);
  };

  if (!isMounted || !user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-10">
        <header className="mb-12 flex flex-col md:flex-row justify-between items-end gap-6 animate-in slide-in-from-left-4 duration-700">
          <div>
            <h1 className="text-5xl font-black font-headline text-white tracking-tight">Professional Sanctuary</h1>
            <p className="text-muted-foreground text-lg mt-2">Connect with verified clinical psychologists for immediate support.</p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_DOCTORS.map((doc) => (
            <Card key={doc.id} className="glass-card border-none shadow-xl hover:-translate-y-2 transition-all group overflow-hidden rounded-[2.5rem]">
              <div className="h-56 overflow-hidden relative">
                <img src={doc.image} alt={doc.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-ai-hint="doctor psychologist" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
              </div>
              <CardHeader className="relative pt-0 -mt-12">
                <Avatar className="h-24 w-24 border-4 border-primary/20 shadow-2xl">
                  <AvatarImage src={doc.image} />
                  <AvatarFallback className="bg-primary/20 text-primary font-black text-2xl">{doc.name[0]}</AvatarFallback>
                </Avatar>
                <div className="pt-4">
                  <CardTitle className="text-2xl font-black font-headline text-white">{doc.name}</CardTitle>
                  <CardDescription className="font-bold text-primary uppercase tracking-widest text-xs mt-1">{doc.specialization}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-1.5 text-amber-500">
                    <Star className="h-5 w-5 fill-current" />
                    <span className="font-black text-lg">{doc.rating}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="h-5 w-5" />
                    <span className="font-bold text-sm uppercase tracking-wider">{doc.experience} exp.</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Available Today</p>
                  <div className="flex flex-wrap gap-2">
                    {doc.slots.map(s => (
                      <Badge key={s} variant="secondary" className="bg-white/5 text-white/70 hover:bg-primary/20 font-bold border-none px-3 py-1">{s}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
              <CardFooter className="pt-6 border-t border-white/5">
                <Button className="w-full h-14 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black text-lg shadow-xl shadow-primary/20" onClick={() => {
                  setSelectedDoctor(doc);
                  setIsConfirming(true);
                }}>
                  Request Booking <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <Dialog open={isConfirming} onOpenChange={setIsConfirming}>
          <DialogContent className="glass-card border-primary/20">
            {isSuccess ? (
              <div className="py-12 text-center space-y-6 animate-in zoom-in-95 duration-500">
                <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-3xl flex items-center justify-center mx-auto border border-emerald-500/30">
                  <Check className="h-10 w-10" />
                </div>
                <div>
                  <h3 className="text-3xl font-black font-headline text-white">Request Sent!</h3>
                  <p className="text-muted-foreground mt-2">Your consultation request with {selectedDoctor?.name} is being prioritized.</p>
                </div>
              </div>
            ) : (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl font-black font-headline text-white">Confirm Consultation</DialogTitle>
                  <DialogDescription className="text-muted-foreground">Select an available time slot for your secure session with {selectedDoctor?.name}.</DialogDescription>
                </DialogHeader>
                <div className="py-8 space-y-6">
                  <Label className="text-white font-bold uppercase text-[10px] tracking-widest">Choose Your Slot</Label>
                  <div className="grid grid-cols-2 gap-4">
                    {selectedDoctor?.slots.map((s: string) => (
                      <Button
                        key={s}
                        variant={selectedSlot === s ? 'default' : 'outline'}
                        className={`h-14 rounded-2xl font-bold transition-all ${
                          selectedSlot === s ? 'bg-primary border-none text-white' : 'bg-white/5 border-white/10 text-muted-foreground hover:bg-primary/10'
                        }`}
                        onClick={() => setSelectedSlot(s)}
                      >
                        {s}
                      </Button>
                    ))}
                  </div>
                </div>
                <DialogFooter className="gap-3">
                  <Button variant="ghost" className="h-12 rounded-xl text-muted-foreground hover:text-white" onClick={() => setIsConfirming(false)}>Cancel</Button>
                  <Button disabled={!selectedSlot} className="h-12 px-8 rounded-xl bg-primary hover:bg-primary/90 font-black" onClick={handleBooking}>Confirm & Send Request</Button>
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
