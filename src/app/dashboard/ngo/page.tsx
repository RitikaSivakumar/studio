"use client";

import React, { useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { useStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { 
  Users, 
  AlertTriangle, 
  PieChart as PieChartIcon, 
  BarChart as BarChartIcon, 
  Activity,
  UserCheck
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

export default function NGODashboard() {
  const { user } = useStore();
  const router = useRouter();

  useEffect(() => {
    if (!user || user.role !== 'NGO') {
      router.push('/');
    }
  }, [user, router]);

  if (!user || user.role !== 'NGO') return null;

  const stats = [
    { title: 'Total Registered Users', value: '1,248', icon: Users, color: 'text-blue-400', bg: 'bg-blue-500/20' },
    { title: 'Critical Risk Cases', value: '42', icon: AlertTriangle, color: 'text-rose-400', bg: 'bg-rose-500/20' },
    { title: 'Active Consultations', value: '156', icon: UserCheck, color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
    { title: 'Peer Posts Today', value: '89', icon: Activity, color: 'text-purple-400', bg: 'bg-purple-500/20' },
  ];

  const categoryData = [
    { name: 'Students', value: 450 },
    { name: 'Employees', value: 380 },
    { name: 'Seniors', value: 120 },
    { name: 'Homemakers', value: 298 },
  ];

  const severityData = [
    { name: 'Minimal', count: 600 },
    { name: 'Mild', count: 350 },
    { name: 'Moderate', count: 200 },
    { name: 'Severe', count: 98 },
  ];

  const COLORS = ['#60A5FA', '#3B82F6', '#10B981', '#F59E0B'];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-10">
        <header className="mb-10">
          <h1 className="text-4xl font-bold font-headline mb-3 text-primary">Anonymous Monitoring Dashboard</h1>
          <p className="text-muted-foreground text-lg font-light">NGO Portal: Aggregated psychological wellness statistics across all user segments.</p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((s, i) => (
            <Card key={i} className="border-primary/10 bg-card/60 backdrop-blur-sm shadow-xl group hover:-translate-y-1 transition-all">
              <CardContent className="pt-8">
                <div className="flex items-center justify-between mb-6">
                  <div className={`p-4 rounded-2xl ${s.bg} group-hover:scale-110 transition-transform`}>
                    <s.icon className={`h-8 w-8 ${s.color}`} />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-bold uppercase tracking-widest">{s.title}</p>
                  <p className="text-4xl font-bold mt-2 text-white">{s.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-primary/10 bg-card/60 backdrop-blur-sm shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 font-headline text-2xl text-primary">
                <PieChartIcon className="h-6 w-6" />
                User Category Distribution
              </CardTitle>
              <CardDescription className="text-muted-foreground/70">Anonymous breakdown by registration type.</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={110}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-4 mt-6 text-sm font-medium">
                {categoryData.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-secondary/20">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                    <span className="text-muted-foreground">{item.name}: <span className="text-white font-bold">{item.value}</span></span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/10 bg-card/60 backdrop-blur-sm shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 font-headline text-2xl text-primary">
                <BarChartIcon className="h-6 w-6" />
                Symptom Severity Trends
              </CardTitle>
              <CardDescription className="text-muted-foreground/70">Aggregated PHQ-9 & GAD-7 assessment data.</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={severityData}>
                  <CartesianGrid stroke="hsl(var(--primary)/0.1)" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip cursor={{ fill: 'hsl(var(--primary)/0.05)' }} contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                  <Bar dataKey="count" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12">
          <Card className="bg-destructive/10 border-2 border-destructive/20 shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <AlertTriangle className="h-40 w-40 text-destructive" />
            </div>
            <CardHeader>
              <CardTitle className="text-destructive text-2xl font-headline flex items-center gap-2">
                <AlertTriangle className="h-6 w-6" />
                Critical Cases Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="space-y-6">
                <p className="text-lg text-muted-foreground font-light leading-relaxed">
                  The system has flagged <span className="text-destructive font-bold">42 critical cases</span> this month. All flagged users were automatically prompted to book doctor appointments and received resource guides. 
                  NGO focus should be on increasing rural outreach for <span className="text-primary font-bold">"Senior Citizen"</span> and <span className="text-primary font-bold">"Homemaker"</span> categories which show higher risk trends.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="p-6 bg-card/60 rounded-xl border border-destructive/20 text-center shadow-lg">
                    <p className="text-5xl font-bold text-destructive">8.5%</p>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest mt-2 font-bold">Severe Risk Ratio</p>
                  </div>
                  <div className="p-6 bg-card/60 rounded-xl border border-emerald-500/20 text-center shadow-lg">
                    <p className="text-5xl font-bold text-emerald-400">92%</p>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest mt-2 font-bold">Intervention Success</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}