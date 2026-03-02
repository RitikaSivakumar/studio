'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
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
  MessageSquare,
  Search
} from 'lucide-react';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import ConsultationRoom from '@/components/shared/ConsultationRoom';
import { Input } from '@/components/ui/input';

export default function DoctorDashboard() {
  const { user, appointments, updateAppointment, setActiveCall } = useStore();
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !user || user.role !== 'DOCTOR') return null;

  const patients = [
    { id: 'p1', name: 'Alex Johnson', age: 24, category: 'Student', phq9: 14, gad7: 12, status: 'Moderate' },
    { id: 'p2', name: 'Maria Garcia', age: 35, category: 'Employee', phq9: 18, gad7: 16, status: 'Severe' },
  ];

  const handleStartCall = (patientId: string) => {
    setActiveCall({
      id: Math.random().toString(36).substr(2, 9),
      doctorId: user.id,
      userId: patientId,
      status: 'CALLING'
    });
  };

  return (
    <div className="relative p-8 md:p-16 max-w-7xl mx-auto space-y-12 animate-in fade-in duration-1000">
      <ConsultationRoom />
      
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div>
          <h1 className="text-6xl font-black font-headline mb-4 text-white tracking-tighter">Clinical Workspace</h1>
          <p className="text-muted-foreground/60 text-xl font-light">Securely manage patient assessment indices and virtual interventions.</p>
        </div>
        <div className="flex gap-6">
           <div className="p-8 glass-card rounded-[2.5rem] flex items-center gap-6 premium-border">
            <Users className="h-10 w-10 text-primary" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-black mb-1">Active Roster</p>
              <p className="text-3xl font-black text-white">12</p>
            </div>
          </div>
          <div className="p-8 glass-card rounded-[2.5rem] flex items-center gap-6 border-primary/20">
            <Calendar className="h-10 w-10 text-primary" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-black mb-1">Sessions Today</p>
              <p className="text-3xl font-black text-white">{appointments.filter(a => a.status === 'ACCEPTED').length}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          <Card className="glass-card border-none rounded-[3rem] overflow-hidden p-10">
            <div className="flex items-center gap-4 mb-10">
              <ClipboardList className="h-8 w-8 text-primary" />
              <CardTitle className="font-headline text-3xl text-white tracking-tight">Incoming Interventions</CardTitle>
            </div>
            
            {appointments.filter(a => a.status === 'PENDING').length === 0 ? (
              <div className="text-center py-20 text-muted-foreground/30 italic bg-white/5 rounded-[2.5rem] border border-dashed border-white/5">
                <Info className="h-12 w-12 mx-auto mb-4 opacity-20" />
                <p className="text-lg">No pending clinical requests at this moment.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {appointments.filter(a => a.status === 'PENDING').map((app) => (
                  <div key={app.id} className="flex items-center justify-between p-8 rounded-[2.5rem] bg-white/5 border border-white/5 hover:border-primary/40 transition-all group">
                    <div className="flex items-center gap-6">
                      <div className="h-16 w-16 bg-primary/20 text-primary rounded-2xl flex items-center justify-center font-black text-2xl shadow-xl">
                        {app.user_id.slice(0, 1).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-black text-xl text-white">Patient Record: {app.user_id.slice(0, 8)}</p>
                        <p className="text-xs text-primary font-black uppercase tracking-[0.2em] mt-1">{app.time_slot} • Wellness Intervention</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Button variant="ghost" className="text-rose-400 hover:bg-rose-500/10 rounded-2xl h-14 w-14" onClick={() => updateAppointment(app.id, 'REJECTED')}>
                        <X className="h-7 w-7" />
                      </Button>
                      <Button className="rounded-2xl font-black h-14 px-10 text-lg shadow-2xl shadow-primary/20" onClick={() => updateAppointment(app.id, 'ACCEPTED')}>
                        Accept Session
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <Card className="glass-card border-none rounded-[3rem] overflow-hidden p-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
              <CardTitle className="font-headline text-3xl text-white tracking-tight">Clinical Registry</CardTitle>
              <div className="relative w-full md:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search patient indices..." className="pl-12 h-14 rounded-2xl bg-white/5 border-white/10 focus:ring-primary text-white" />
              </div>
            </div>
            
            <Table>
              <TableHeader className="border-white/5">
                <TableRow className="hover:bg-transparent border-white/5">
                  <TableHead className="text-primary font-black uppercase tracking-[0.2em] text-[10px] py-6">Patient Identifier</TableHead>
                  <TableHead className="text-primary font-black uppercase tracking-[0.2em] text-[10px]">PHQ-9 Index</TableHead>
                  <TableHead className="text-primary font-black uppercase tracking-[0.2em] text-[10px]">GAD-7 Index</TableHead>
                  <TableHead className="text-primary font-black uppercase tracking-[0.2em] text-[10px]">Risk Severity</TableHead>
                  <TableHead className="text-primary font-black uppercase tracking-[0.2em] text-[10px] text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {patients.map((p) => (
                  <TableRow key={p.id} className="border-white/5 hover:bg-white/5 transition-all cursor-pointer group" onClick={() => setSelectedPatient(p)}>
                    <TableCell className="font-black text-lg text-white py-8">{p.name}</TableCell>
                    <TableCell><Badge variant="outline" className="border-primary/30 text-primary font-bold px-3">{p.phq9}</Badge></TableCell>
                    <TableCell><Badge variant="outline" className="border-primary/30 text-primary font-bold px-3">{p.gad7}</Badge></TableCell>
                    <TableCell>
                      <span className={`text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border ${
                        p.status === 'Severe' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                      }`}>
                        {p.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" className="rounded-xl text-muted-foreground group-hover:text-white group-hover:bg-white/5 transition-all">Deep Insights</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>

        <div className="lg:col-span-4 space-y-10">
          <Card className="glass-card border-2 border-primary/20 rounded-[3rem] overflow-hidden shadow-[0_0_80px_rgba(59,130,246,0.15)] sticky top-32">
            <div className="p-10 space-y-10">
              <h2 className="text-2xl font-black font-headline text-white tracking-tight border-b border-white/5 pb-6">Intervention Hub</h2>
              
              {selectedPatient ? (
                <div className="space-y-10 animate-in zoom-in-95 duration-500">
                  <div className="text-center">
                    <div className="h-32 w-32 bg-primary/20 text-primary rounded-[2.5rem] flex items-center justify-center font-black text-5xl mx-auto mb-6 border-2 border-primary/40 shadow-2xl">
                      {selectedPatient.name.charAt(0)}
                    </div>
                    <h3 className="text-3xl font-black text-white tracking-tight">{selectedPatient.name}</h3>
                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mt-2">{selectedPatient.category}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="p-6 bg-white/5 rounded-3xl border border-white/10 text-center">
                      <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-black mb-2">PHQ Score</p>
                      <p className="text-3xl font-black text-white">{selectedPatient.phq9}</p>
                    </div>
                    <div className="p-6 bg-white/5 rounded-3xl border border-white/10 text-center">
                      <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-black mb-2">GAD Score</p>
                      <p className="text-3xl font-black text-white">{selectedPatient.gad7}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">Session Memo</p>
                    <div className="text-base font-light leading-relaxed text-muted-foreground/80 bg-white/5 p-8 rounded-[2rem] border border-white/5 italic">
                      "Patient showing high resilience despite elevated PHQ scores. Continued surveillance of avoidance patterns recommended."
                    </div>
                  </div>

                  <div className="space-y-4 pt-6">
                    <Button 
                      className="w-full h-20 rounded-[2rem] bg-primary hover:bg-primary/90 text-white font-black text-xl shadow-[0_0_40px_rgba(59,130,246,0.3)] group"
                      onClick={() => handleStartCall(selectedPatient.id)}
                    >
                      <Video className="mr-3 h-8 w-8 group-hover:scale-110 transition-transform" /> Connect Now
                    </Button>
                    <Button variant="outline" className="w-full h-16 rounded-[2rem] border-white/10 text-muted-foreground hover:text-white hover:bg-white/5 font-bold text-lg">
                      <MessageSquare className="mr-2 h-5 w-5" /> Secure Chat
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-32 space-y-6 opacity-40">
                  <Users className="h-20 w-20 mx-auto text-primary animate-pulse" />
                  <p className="text-lg font-light leading-relaxed px-10">Select a patient profile to access diagnostic history and initiate secure video interventions.</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}