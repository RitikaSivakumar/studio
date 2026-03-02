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
    id: 'd1',
    name: 'Dr. Sarah Mitchell',
    specialization: 'Clinical Psychologist',
    experience: '12 Years',
    image: 'https://picsum.photos/seed/doc1/400/400',
    slots: ['10:00 AM', '02:00 PM', '04:30 PM'],
    rating: 4.9
  },
  {
    id: 'd2',
    name: 'Dr. James Wilson',
    specialization: 'Cognitive Behavioral Therapist',
    experience: '8 Years',
    image: 'https://picsum.photos/seed/doc2/400/400',
    slots: ['11:30 AM', '03:00 PM'],
    rating: 4.8
  },
  {
    id: 'd3',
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
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-bold font-headline text-primary mb-2">Connect with Professionals</h1>
          <p className="text-muted-foreground">Schedule a session with our verified clinical psychologists and therapists.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_DOCTORS.map((doc) => (
            <Card key={doc.id} className="border-none shadow-sm hover:shadow-xl transition-all group overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img src={doc.image} alt={doc.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-ai-hint="doctor psychologist" />
              </div>
              <CardHeader className="relative pt-0 -mt-10">
                <Avatar className="h-20 w-20 border-4 border-white shadow-lg">
                  <AvatarImage src={doc.image} />
                  <AvatarFallback>{doc.name[0]}</AvatarFallback>
                </Avatar>
                <div className="pt-4">
                  <CardTitle className="text-xl font-headline">{doc.name}</CardTitle>
                  <CardDescription className="font-medium text-primary">{doc.specialization}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="font-bold">{doc.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{doc.experience} exp.</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {doc.slots.map(s => (
                    <Badge key={s} variant="secondary" className="font-normal">{s}</Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="border-t pt-4">
                <Button className="w-full rounded-xl" onClick={() => {
                  setSelectedDoctor(doc);
                  setIsConfirming(true);
                }}>
                  Book Consultation <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <Dialog open={isConfirming} onOpenChange={setIsConfirming}>
          <DialogContent>
            {isSuccess ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <Check className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold font-headline">Request Sent!</h3>
                <p className="text-muted-foreground">Your appointment request with {selectedDoctor?.name} is pending review.</p>
              </div>
            ) : (
              <>
                <DialogHeader>
                  <DialogTitle>Confirm Appointment</DialogTitle>
                  <DialogDescription>Select an available time slot for your consultation with {selectedDoctor?.name}.</DialogDescription>
                </DialogHeader>
                <div className="py-6 space-y-4">
                  <Label>Available Slots for Today</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedDoctor?.slots.map((s: string) => (
                      <Button
                        key={s}
                        variant={selectedSlot === s ? 'default' : 'outline'}
                        className="rounded-xl"
                        onClick={() => setSelectedSlot(s)}
                      >
                        {s}
                      </Button>
                    ))}
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="ghost" onClick={() => setIsConfirming(false)}>Cancel</Button>
                  <Button disabled={!selectedSlot} onClick={handleBooking}>Confirm Booking</Button>
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}