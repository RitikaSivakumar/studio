
"use client";

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useStore } from '@/lib/store';
import { 
  Users, 
  Calendar, 
  Video, 
  Check, 
  X, 
  Info,
  ClipboardList,
  MessageSquare
} from 'lucide-react';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { useRouter } from 'next/navigation';
import ConsultationRoom from '@/components/shared/ConsultationRoom';

export default function DoctorDashboard() {
  const { user, appointments, updateAppointment, setActiveCall, activeCall } = useStore();
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && (!user || user.role !== 'DOCTOR')) {
      router.push('/');
    }
  }, [user, router, isMounted]);

  if (!isMounted || !user || user.role !== 'DOCTOR') return null;

  const patients = [
    { id: 'p1', name: 'Alex Johnson', age: 24, category: 'Student', phq9: 14, gad7: 12, status: 'Moderate' },
    { id: 'p2', name: 'Maria Garcia', age: 35, category: 'Employee', phq9: 18, gad7: 16, status: 'Severe' },
  ];

  const handleStartCall = (patientId: string) => {
    setActiveCall({
      id: Math.random().toString(36).substr(2, 9),
      doctorId: user.id,
      userId: patientId,
      status: 'CONNECTED' // Direct to connected for simulation
    });
  };

  return (
    <div className="min-h-screen bg-background relative">
      <Navbar />
      <ConsultationRoom />
      
      <main className="max-w-7xl mx-auto px-6 py-12">
        <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 animate-in fade-in slide-in-from-left-4 duration-700">
          <div>
            <h1 className="text-5xl font-black font-headline mb-4 text-white">Clinical Workspace</h1>
            <p className="text-muted-foreground text-lg font-light">Manage patient wellness, assessments, and secure consultations.</p>
          </div>
          <div className="flex gap-4">
             <div className="p-6 glass-card rounded-3xl flex items-center gap-4">
              <Users className="h-8 w-8 text-primary" />
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Active Patients</p>
                <p className="text-2xl font-black text-white">12</p>
              </div>
            </div>
            <div className="p-6 glass-card rounded-3xl flex items-center gap-4 border-primary/20">
              <Calendar className="h-8 w-8 text-primary" />
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Booked Today</p>
                <p className="text-2xl font-black text-white">4</p>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="glass-card border-none rounded-3xl overflow-hidden shadow-2xl">
              <CardHeader className="pt-8">
                <CardTitle className="font-headline text-2xl text-white flex items-center gap-3">
                  <ClipboardList className="h-6 w-6 text-primary" />
                  Appointment Requests
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-8">
                {appointments.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground/50 italic bg-white/5 rounded-2xl border border-dashed border-white/10">
                    <Info className="h-10 w-10 mx-auto mb-3 opacity-30" />
                    <p>No new requests available at the moment.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {appointments.map((app) => (
                      <div key={app.id} className="flex items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/20 transition-all group">
                        <div className="flex items-center gap-4">
                          <div className="h-12 w-12 bg-primary/20 text-primary rounded-xl flex items-center justify-center font-black text-xl">
                            P
                          </div>
                          <div>
                            <p className="font-bold text-white">Patient ID: {app.user_id.slice(0, 8)}</p>
                            <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">{app.time_slot} • Urgent</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          {app.status === 'PENDING' ? (
                            <>
                              <Button variant="ghost" className="text-destructive hover:bg-destructive/10 rounded-xl" onClick={() => updateAppointment(app.id, 'REJECTED')}>
                                <X className="h-5 w-5 mr-1" />
                              </Button>
                              <Button className="rounded-xl font-bold px-6 shadow-lg shadow-primary/20" onClick={() => updateAppointment(app.id, 'ACCEPTED')}>
                                <Check className="h-5 w-5 mr-1" /> Accept
                              </Button>
                            </>
                          ) : (
                            <Badge variant={app.status === 'ACCEPTED' ? 'default' : 'destructive'} className="rounded-full px-4 py-1 text-[10px] font-black uppercase tracking-widest">
                              {app.status}
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="glass-card border-none rounded-3xl overflow-hidden shadow-2xl">
              <CardHeader className="pt-8">
                <CardTitle className="font-headline text-2xl text-white">Patient Clinical History</CardTitle>
              </CardHeader>
              <CardContent className="pb-8">
                <Table>
                  <TableHeader className="border-white/5">
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="text-primary font-bold uppercase tracking-widest text-xs">Patient</TableHead>
                      <TableHead className="text-primary font-bold uppercase tracking-widest text-xs">PHQ-9</TableHead>
                      <TableHead className="text-primary font-bold uppercase tracking-widest text-xs">GAD-7</TableHead>
                      <TableHead className="text-primary font-bold uppercase tracking-widest text-xs">Severity</TableHead>
                      <TableHead className="text-primary font-bold uppercase tracking-widest text-xs text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {patients.map((p) => (
                      <TableRow key={p.id} className="border-white/5 hover:bg-white/5 transition-colors cursor-pointer" onClick={() => setSelectedPatient(p)}>
                        <TableCell className="font-bold text-white py-6">{p.name}</TableCell>
                        <TableCell><Badge variant="outline" className="border-primary/20 text-primary">{p.phq9}</Badge></TableCell>
                        <TableCell><Badge variant="outline" className="border-primary/20 text-primary">{p.gad7}</Badge></TableCell>
                        <TableCell>
                          <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                            p.status === 'Severe' ? 'bg-destructive/10 text-destructive border border-destructive/20' : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                          }`}>
                            {p.status}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-white">View</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="glass-card border-2 border-primary/20 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(59,130,246,0.15)] sticky top-32">
              <CardHeader className="pt-8">
                <CardTitle className="text-xl font-headline text-white">Focused Insight</CardTitle>
              </CardHeader>
              <CardContent className="pb-8">
                {selectedPatient ? (
                  <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
                    <div className="text-center">
                      <div className="h-24 w-24 bg-primary/20 text-primary rounded-3xl flex items-center justify-center font-black text-4xl mx-auto mb-4 border border-primary/30 shadow-2xl">
                        {selectedPatient.name.charAt(0)}
                      </div>
                      <h3 className="text-2xl font-black text-white">{selectedPatient.name}</h3>
                      <p className="text-xs font-bold text-primary uppercase tracking-widest mt-1">{selectedPatient.category}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-1">PHQ Score</p>
                        <p className="text-2xl font-black text-white">{selectedPatient.phq9}</p>
                      </div>
                      <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-1">GAD Score</p>
                        <p className="text-2xl font-black text-white">{selectedPatient.gad7}</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Clinical Memo</p>
                      <div className="text-sm font-light leading-relaxed text-muted-foreground/80 bg-white/5 p-5 rounded-2xl border border-white/5">
                        Last session indicated improvement in sleep patterns but continued social anxiety during work hours. Flagged for follow-up session.
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Button 
                        className="w-full h-14 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground font-black text-lg shadow-xl shadow-primary/20 group"
                        onClick={() => handleStartCall(selectedPatient.id)}
                      >
                        <Video className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform" /> Start Session
                      </Button>
                      <Button variant="outline" className="w-full h-12 rounded-2xl border-white/10 text-muted-foreground hover:text-white hover:bg-white/5 font-bold">
                        <MessageSquare className="mr-2 h-4 w-4" /> Secure Chat
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-20 text-muted-foreground/40 italic font-light">
                    <Users className="h-12 w-12 mx-auto mb-4 opacity-10" />
                    <p>Select a patient record to initiate consultation or view clinical insights.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
