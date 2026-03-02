'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { useStore } from '@/lib/store';
import { 
  AlertTriangle, 
  PieChart as PieChartIcon, 
  BarChart as BarChartIcon, 
  Activity,
  UserCheck,
  Globe as GlobeIcon,
  TrendingDown,
  Layers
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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !user || user.role !== 'NGO') return null;

  const stats = [
    { title: 'Global Regions', value: '14 Active', icon: GlobeIcon, color: 'text-blue-400', bg: 'bg-blue-500/20' },
    { title: 'Silent Failure Index', value: '42.8', icon: Activity, color: 'text-rose-400', bg: 'bg-rose-500/20' },
    { title: 'Prevention Reach', value: '12.4k', icon: UserCheck, color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
    { title: 'Early Signals', value: '892', icon: Layers, color: 'text-purple-400', bg: 'bg-purple-500/20' },
  ];

  const regionalRiskData = [
    { name: 'North America', risk: 32 },
    { name: 'Western Europe', risk: 28 },
    { name: 'South Asia', risk: 65 },
    { name: 'Sub-Saharan Africa', risk: 78 },
    { name: 'East Asia', risk: 45 },
  ];

  const categoryRiskData = [
    { name: 'Students', value: 45 },
    { name: 'Corporate', value: 25 },
    { name: 'Seniors', value: 20 },
    { name: 'Others', value: 10 },
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#f43f5e'];

  return (
    <div className="relative p-8 md:p-16 max-w-7xl mx-auto space-y-12 animate-in fade-in duration-1000">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div>
          <h1 className="text-6xl font-black font-headline mb-4 text-white tracking-tighter">Global Insight Hub</h1>
          <p className="text-muted-foreground/60 text-xl font-light italic">Aggregated Silent Failure Indices & SDG Risk Mapping.</p>
        </div>
        <div className="px-8 py-4 bg-rose-500/10 border-2 border-rose-500/20 rounded-[2rem] flex items-center gap-4 animate-pulse">
          <AlertTriangle className="h-6 w-6 text-rose-400" />
          <span className="text-xs font-black text-rose-400 uppercase tracking-[0.3em]">2 Global Regions Flagged Critical</span>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <Card key={i} className="glass-card border-none shadow-2xl hover:-translate-y-2 transition-all duration-500 rounded-[3rem] p-4">
            <CardContent className="pt-8 space-y-6">
              <div className={`p-5 rounded-[1.5rem] ${s.bg} w-fit shadow-inner`}>
                <s.icon className={`h-10 w-10 ${s.color}`} />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.3em] mb-2">{s.title}</p>
                <p className="text-5xl font-black text-white tracking-tighter">{s.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <Card className="lg:col-span-8 glass-card border-none rounded-[3rem] overflow-hidden p-10">
          <div className="flex items-center gap-4 mb-10">
            <BarChartIcon className="h-8 w-8 text-primary" />
            <CardTitle className="font-headline text-3xl text-white tracking-tight">Regional Silent Failure Index (SFI)</CardTitle>
          </div>
          <div className="h-[450px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={regionalRiskData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid stroke="hsl(var(--primary)/0.05)" strokeDasharray="3 3" horizontal={true} vertical={false} />
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis dataKey="name" type="category" stroke="hsl(var(--muted-foreground))" fontSize={14} tickLine={false} axisLine={false} width={150} />
                <Tooltip 
                  cursor={{ fill: 'hsl(var(--primary)/0.05)' }} 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '1.5rem' }} 
                />
                <Bar dataKey="risk" fill="hsl(var(--primary))" radius={[0, 20, 20, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="lg:col-span-4 glass-card border-none rounded-[3rem] overflow-hidden p-10">
          <div className="flex items-center gap-4 mb-10">
            <PieChartIcon className="h-8 w-8 text-primary" />
            <CardTitle className="font-headline text-3xl text-white tracking-tight">Demographics</CardTitle>
          </div>
          <div className="h-[350px]">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryRiskData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={10}
                  dataKey="value"
                >
                  {categoryRiskData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: 'none', borderRadius: '1.5rem' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-8">
            {categoryRiskData.map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/5">
                <div className="w-3 h-3 rounded-full shadow-lg" style={{ backgroundColor: COLORS[i] }} />
                <span className="text-xs font-black uppercase text-white tracking-widest">{item.name}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="bg-primary/5 border-2 border-primary/20 rounded-[4rem] overflow-hidden relative group">
        <div className="absolute top-0 right-0 p-16 opacity-5 group-hover:scale-110 transition-transform duration-1000">
          <GlobeIcon className="h-64 w-64 text-primary" />
        </div>
        <div className="p-16 relative z-10 space-y-12">
          <CardTitle className="text-4xl text-white font-headline tracking-tighter flex items-center gap-4">
            <TrendingDown className="h-10 w-10 text-emerald-400" />
            Early-Warning Intelligence Protocol
          </CardTitle>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="space-y-10">
              <p className="text-2xl text-muted-foreground/80 leading-relaxed font-light italic">
                "Silent failure patterns detected in <span className="text-white font-black underline decoration-primary">South Asia</span> indicate rising disengagement in the Student category. This aligns with SDG 4 (Quality Education) risks at a pre-systemic level."
              </p>
              <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/10 shadow-2xl">
                <p className="text-[10px] uppercase font-black text-primary tracking-[0.3em] mb-4">Strategic Recommendation</p>
                <p className="text-white text-lg font-medium">Increase local counselor outreach in identified educational sanctuary hubs within the next 48 hours.</p>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="grid grid-cols-2 gap-8 w-full">
                <div className="p-10 bg-black/40 rounded-[3rem] border border-white/5 text-center shadow-2xl">
                  <p className="text-6xl font-black text-white tracking-tighter">8.2%</p>
                  <p className="text-[10px] text-primary uppercase tracking-[0.3em] mt-4 font-black">Risk Reduction</p>
                </div>
                <div className="p-10 bg-black/40 rounded-[3rem] border border-white/5 text-center shadow-2xl">
                  <p className="text-6xl font-black text-emerald-400 tracking-tighter">94%</p>
                  <p className="text-[10px] text-primary uppercase tracking-[0.3em] mt-4 font-black">Efficacy Rate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}