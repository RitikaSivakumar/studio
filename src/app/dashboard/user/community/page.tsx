
"use client";

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useStore, CommunityPost } from '@/lib/store';
import { Users, Send, MessageSquare, ShieldCheck, Heart, Info } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

export default function CommunityPage() {
  const { user, communityPosts, addPost } = useStore();
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [isPosting, setIsPosting] = useState(false);
  const [showSimilarity, setShowSimilarity] = useState(false);

  const handlePost = () => {
    if (!newTitle.trim() || !newContent.trim()) return;
    
    // Simulate similarity detection
    if (newContent.toLowerCase().includes('stress') || newContent.toLowerCase().includes('sad')) {
      setShowSimilarity(true);
    }

    const post: CommunityPost = {
      id: Math.random().toString(36).substr(2, 9),
      anonymous_id: user?.anonymous_id || 'Anonymous',
      title: newTitle,
      content: newContent,
      timestamp: new Date().toISOString()
    };

    addPost(post);
    setNewTitle('');
    setNewContent('');
    setIsPosting(false);
    setTimeout(() => setShowSimilarity(false), 5000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 py-10">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold font-headline text-primary flex items-center gap-2">
              <Users className="h-8 w-8" />
              Peer Support Sanctuary
            </h1>
            <p className="text-muted-foreground mt-2">Connect anonymously with others. You are not alone.</p>
          </div>
          <Button onClick={() => setIsPosting(true)}>
            Share Your Story
          </Button>
        </header>

        {showSimilarity && (
          <Alert className="mb-8 border-primary/20 bg-primary/5 animate-in slide-in-from-top-4 duration-500">
            <Heart className="h-4 w-4 text-primary" />
            <AlertTitle>You are not alone.</AlertTitle>
            <AlertDescription>
              We've noticed others in the community are experiencing similar challenges. Your courage to share helps everyone.
            </AlertDescription>
          </Alert>
        )}

        {isPosting && (
          <Card className="mb-10 border-none shadow-md animate-in slide-in-from-top-4">
            <CardHeader>
              <CardTitle>Create Anonymous Post</CardTitle>
              <CardDescription>Share your thoughts securely. Only your anonymous ID ({user?.anonymous_id}) will be shown.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" placeholder="A short headline..." value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="content">Your Message</Label>
                <Textarea id="content" placeholder="Share what's on your mind..." className="min-h-[120px]" value={newContent} onChange={(e) => setNewContent(e.target.value)} />
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsPosting(false)}>Cancel</Button>
              <Button onClick={handlePost}>Post Anonymously <Send className="ml-2 h-4 w-4" /></Button>
            </CardFooter>
          </Card>
        )}

        <div className="space-y-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground bg-accent/5 p-3 rounded-lg border border-accent/10">
            <ShieldCheck className="h-4 w-4 text-accent" />
            Identity Protection Active: Real names and emails are never displayed here.
          </div>

          {communityPosts.map((post) => (
            <Card key={post.id} className="border-none shadow-sm hover:shadow-md transition-all">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl font-headline">{post.title}</CardTitle>
                    <p className="text-xs text-muted-foreground mt-1">
                      Posted by <span className="font-semibold text-primary">{post.anonymous_id}</span> • {formatDistanceToNow(new Date(post.timestamp))} ago
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 whitespace-pre-wrap">{post.content}</p>
              </CardContent>
              <CardFooter className="border-t pt-4 flex gap-4">
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                  <Heart className="mr-2 h-4 w-4" /> Support
                </Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  <MessageSquare className="mr-2 h-4 w-4" /> Reply
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {communityPosts.length === 0 && (
          <div className="text-center py-20">
            <Info className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">The sanctuary is quiet. Be the first to reach out.</p>
          </div>
        )}
      </main>
    </div>
  );
}
