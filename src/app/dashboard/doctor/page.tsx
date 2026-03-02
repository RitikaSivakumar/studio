
"use client";

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useStore, Appointment } from '@/lib/store';
import { 
  Users, 
  Calendar, 
  MessageSquare, 
  Check, 
  X, 
  Info,
  ClipboardList
} from 'lucide-react';
import { format } from 'date-fns';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { useRouter } from 'next/navigation';

export default function DoctorDashboard() {
  const { user, appointments, updateAppointment } = useStore();
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    if (!user || user.role !== 'DOCTOR') {
      router.push('/');
    }
  }, [user, router]);

  if (!user || user.role !== 'DOCTOR') return null;

  // Mock patient data linked to appointments
  const patients = [
    { id: 'p1', name: 'Alex Johnson', age: 24, category: 'Student', phq9: 14, gad7: 12, status: 'Moderate' },
    { id: 'p2', name: 'Maria Garcia', age: 35, category: 'Employee', phq9: 18, gad7: 16, status: 'Severe' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-10">
        <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline mb-2 text-primary">Doctor's Workspace</h1>
            <p className="text-muted-foreground">Manage your patients, clinical assessments, and schedules.</p>
          </div>
          <div className="flex gap-4">
            <Card className="p-4 border-none shadow-sm flex items-center gap-4 bg-primary/5">
              <Users className="h-6 w-6 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground uppercase">Patients</p>
                <p className="text-xl font-bold">12 Active</p>
              </div>
            </Card>
            <Card className="p-4 border-none shadow-sm flex items-center gap-4 bg-primary/5">
              <Calendar className="h-6 w-6 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground uppercase">Today</p>
                <p className="text-xl font-bold">4 Bookings</p>
              </div>
            </Card>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                  <ClipboardList className="h-5 w-5 text-primary" />
                  Appointment Requests
                </CardTitle>
                <CardDescription>Recent booking requests from users.</CardDescription>
              </CardHeader>
              <CardContent>
                {appointments.length === 0 ? (
                  <div className="text-center py-10 text-muted-foreground">
                    <Info className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>No pending appointment requests.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {appointments.map((app) => (
                      <div key={app.id} className="flex items-center justify-between p-4 rounded-xl border border-primary/10 hover:bg-primary/5 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="h-10 w-10 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold">
                            U
                          </div>
                          <div>
                            <p className="font-bold">Patient ID: {app.user_id.slice(0, 5)}...</p>
                            <p className="text-xs text-muted-foreground">{app.time_slot} • Today</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {app.status === 'PENDING' ? (
                            <>
                              <Button size="sm" variant="outline" className="text-destructive hover:bg-destructive/5" onClick={() => updateAppointment(app.id, 'REJECTED')}>
                                <X className="h-4 w-4 mr-1" /> Reject
                              </Button>
                              <Button size="sm" onClick={() => updateAppointment(app.id, 'ACCEPTED')}>
                                <Check className="h-4 w-4 mr-1" /> Accept
                              </Button>
                            </>
                          ) : (
                            <Badge variant={app.status === 'ACCEPTED' ? 'default' : 'destructive'} className="rounded-full px-4">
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

            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="font-headline">Recent Patient History</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Patient</TableHead>
                      <TableHead>Age</TableHead>
                      <TableHead>PHQ-9</TableHead>
                      <TableHead>GAD-7</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {patients.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell className="font-medium">{p.name}</TableCell>
                        <TableCell>{p.age}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{p.phq9}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">{p.gad7}</Badge>
                        </TableCell>
                        <TableCell>
                          <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                            p.status === 'Severe' ? 'bg-destructive/10 text-destructive' : 'bg-amber-100 text-amber-700'
                          }`}>
                            {p.status}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm" onClick={() => setSelectedPatient(p)}>View Details</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="border-none shadow-sm bg-primary/5">
              <CardHeader>
                <CardTitle className="text-lg font-headline">Patient Insights</CardTitle>
              </CardHeader>
              <CardContent>
                {selectedPatient ? (
                  <div className="space-y-6">
                    <div className="text-center">
                      <div className="h-20 w-20 bg-primary/20 text-primary rounded-full flex items-center justify-center font-bold text-3xl mx-auto mb-3">
                        {selectedPatient.name.charAt(0)}
                      </div>
                      <h3 className="text-xl font-bold">{selectedPatient.name}</h3>
                      <p className="text-sm text-muted-foreground">{selectedPatient.category}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-white rounded-lg border">
                        <p className="text-[10px] text-muted-foreground uppercase">PHQ-9 Score</p>
                        <p className="text-lg font-bold">{selectedPatient.phq9}</p>
                      </div>
                      <div className="p-3 bg-white rounded-lg border">
                        <p className="text-[10px] text-muted-foreground uppercase">GAD-7 Score</p>
                        <p className="text-lg font-bold">{selectedPatient.gad7}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-bold">Doctor Notes</p>
                      <div className="text-xs text-muted-foreground bg-white p-3 rounded-lg border min-h-[100px]">
                        Last session indicated improvement in sleep patterns but continued social anxiety during work hours...
                      </div>
                    </div>

                    <Button className="w-full">
                      <MessageSquare className="mr-2 h-4 w-4" /> Start Secure Chat
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-10 text-muted-foreground italic">
                    <p>Select a patient to view detailed history and clinical notes.</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-headline">Upcoming Tasks</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg border border-primary/10">
                  <div className="h-2 w-2 bg-primary rounded-full" />
                  <p className="text-sm">Review GAD-7 scores for Alex</p>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg border border-primary/10">
                  <div className="h-2 w-2 bg-amber-500 rounded-full" />
                  <p className="text-sm">Monthly report submission to NGO</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
