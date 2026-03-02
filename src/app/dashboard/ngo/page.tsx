
"use client";

import React, { useEffect, useState } from 'react';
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
  UserCheck,
  Globe as GlobeIcon,
  TrendingDown,
  Info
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
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && (!user || user.role !== 'NGO')) {
      router.push('/');
    }
  }, [user, router, isMounted]);

  if (!isMounted || !user || user.role !== 'NGO') return null;

  const stats = [
    { title: 'Global Coverage', value: '14 Regions', icon: GlobeIcon, color: 'text-blue-400', bg: 'bg-blue-500/20' },
    { title: 'Silent Failure Index', value: '42.8', icon: Activity, color: 'text-rose-400', bg: 'bg-rose-500/20' },
    { title: 'Prevention Reach', value: '12.4k', icon: UserCheck, color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
    { title: 'Early Signals', value: '892', icon: Activity, color: 'text-purple-400', bg: 'bg-purple-500/20' },
  ];

  const regionalRiskData = [
    { name: 'North America', risk: 32, label: 'Low' },
    { name: 'Western Europe', risk: 28, label: 'Low' },
    { name: 'South Asia', risk: 65, label: 'High' },
    { name: 'Sub-Saharan Africa', risk: 78, label: 'Critical' },
    { name: 'East Asia', risk: 45, label: 'Moderate' },
  ];

  const categoryRiskData = [
    { name: 'Students', value: 45 },
    { name: 'Corporate', value: 25 },
    { name: 'Seniors', value: 20 },
    { name: 'Others', value: 10 },
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#f43f5e'];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-10">
        <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="animate-in slide-in-from-left-4 duration-700">
            <h1 className="text-4xl font-black font-headline mb-3 text-white">Societal Insight Hub</h1>
            <p className="text-muted-foreground text-lg font-light">Aggregated Regional Silent Failure Patterns & SDG Impact.</p>
          </div>
          <div className="px-6 py-3 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center gap-3 animate-pulse">
            <AlertTriangle className="h-5 w-5 text-rose-400" />
            <span className="text-xs font-black text-rose-400 uppercase tracking-widest">2 Regions Flagged Critical</span>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((s, i) => (
            <Card key={i} className="glass-card border-none shadow-xl hover:-translate-y-1 transition-all rounded-[2rem]">
              <CardContent className="pt-8">
                <div className={`p-4 rounded-2xl ${s.bg} w-fit mb-6`}>
                  <s.icon className={`h-8 w-8 ${s.color}`} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">{s.title}</p>
                  <p className="text-4xl font-black mt-2 text-white">{s.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 glass-card border-none rounded-[2rem] overflow-hidden">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 font-headline text-2xl text-white">
                <BarChartIcon className="h-6 w-6 text-primary" />
                Regional Silent Failure Index (SFI)
              </CardTitle>
              <CardDescription>Aggregated human disengagement levels per region.</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={regionalRiskData} layout="vertical">
                  <CartesianGrid stroke="hsl(var(--primary)/0.05)" strokeDasharray="3 3" horizontal={true} vertical={false} />
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis dataKey="name" type="category" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} width={120} />
                  <Tooltip 
                    cursor={{ fill: 'hsl(var(--primary)/0.05)' }} 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '1rem' }} 
                  />
                  <Bar dataKey="risk" fill="hsl(var(--primary))" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="glass-card border-none rounded-[2rem] overflow-hidden">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 font-headline text-2xl text-white">
                <PieChartIcon className="h-6 w-6 text-primary" />
                Vulnerability Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
               <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryRiskData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {categoryRiskData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: 'none', borderRadius: '1rem' }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-2 mt-4 text-[10px] font-bold uppercase tracking-widest">
                {categoryRiskData.map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                    <span className="text-muted-foreground">{item.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12">
          <Card className="bg-primary/5 border-2 border-primary/20 rounded-[2rem] overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <GlobeIcon className="h-40 w-40 text-primary" />
            </div>
            <CardHeader>
              <CardTitle className="text-white text-2xl font-headline flex items-center gap-2">
                <TrendingDown className="h-6 w-6 text-emerald-400" />
                Early-Warning Intelligence
              </CardTitle>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Silent failure patterns detected in <span className="text-white font-bold">South Asia</span> indicate rising disengagement in the "Student" category. This aligns with SDG 4 (Quality Education) risks. 
                    <br/><br/>
                    <span className="text-emerald-400 font-bold">Action Recommended:</span> Increase local counselor outreach in educational hubs.
                  </p>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                    <p className="text-[10px] uppercase font-black text-muted-foreground mb-1">Impact Analysis</p>
                    <p className="text-white">SDG 3 & SDG 4 under critical pressure due to avoidance patterns.</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-6 bg-card/60 rounded-3xl border border-white/10 text-center">
                    <p className="text-4xl font-black text-white">8.2%</p>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-2 font-bold">Risk Reduction</p>
                  </div>
                  <div className="p-6 bg-card/60 rounded-3xl border border-white/10 text-center">
                    <p className="text-4xl font-black text-emerald-400">94%</p>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-2 font-bold">Reach Rate</p>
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
