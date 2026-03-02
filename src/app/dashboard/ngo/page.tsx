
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

  // Mock Aggregated Data
  const stats = [
    { title: 'Total Registered Users', value: '1,248', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
    { title: 'Critical Risk Cases', value: '42', icon: AlertTriangle, color: 'text-rose-600', bg: 'bg-rose-100' },
    { title: 'Active Consultations', value: '156', icon: UserCheck, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { title: 'Peer Posts Today', value: '89', icon: Activity, color: 'text-purple-600', bg: 'bg-purple-100' },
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

  const COLORS = ['#583D8F', '#5C71D6', '#10B981', '#F59E0B'];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-10">
        <header className="mb-10">
          <h1 className="text-3xl font-bold font-headline mb-2">Anonymous Monitoring Dashboard</h1>
          <p className="text-muted-foreground">NGO Portal: Aggregated psychological wellness statistics across all user segments.</p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((s, i) => (
            <Card key={i} className="border-none shadow-sm">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2 rounded-lg ${s.bg}`}>
                    <s.icon className={`h-6 w-6 ${s.color}`} />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium">{s.title}</p>
                  <p className="text-3xl font-bold mt-1">{s.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <PieChartIcon className="h-5 w-5 text-primary" />
                User Category Distribution
              </CardTitle>
              <CardDescription>Anonymous breakdown by registration type.</CardDescription>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-2 mt-4 text-xs font-medium">
                {categoryData.map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                    <span>{item.name}: {item.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <BarChartIcon className="h-5 w-5 text-primary" />
                Symptom Severity Trends
              </CardTitle>
              <CardDescription>Aggregated PHQ-9 & GAD-7 assessment data.</CardDescription>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={severityData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="mt-10">
          <Card className="bg-destructive/5 border-2 border-destructive/10 shadow-sm">
            <CardHeader>
              <CardTitle className="text-destructive font-headline">Critical Cases Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  The system has flagged 42 critical cases this month. All flagged users were automatically prompted to book doctor appointments and received resource guides. 
                  NGO focus should be on increasing rural outreach for "Senior Citizen" and "Homemaker" categories which show higher risk trends.
                </p>
                <div className="flex gap-4">
                  <div className="flex-1 p-4 bg-white rounded-lg border border-destructive/20 text-center">
                    <p className="text-2xl font-bold text-destructive">8.5%</p>
                    <p className="text-xs text-muted-foreground uppercase">Severe Risk Ratio</p>
                  </div>
                  <div className="flex-1 p-4 bg-white rounded-lg border border-destructive/20 text-center">
                    <p className="text-2xl font-bold text-emerald-600">92%</p>
                    <p className="text-xs text-muted-foreground uppercase">Intervention Success</p>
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
