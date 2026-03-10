"use client";

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Globe, BookOpen, ChevronLeft } from 'lucide-react';

export default function DashboardPage() {
  return (
    <main className="relative h-screen w-full flex flex-col items-center justify-center bg-background robot-bg p-6">
      <Link href="/" className="absolute top-8 left-8">
        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-white">
          <ChevronLeft className="mr-2 h-4 w-4" />
          BACK
        </Button>
      </Link>

      <div className="text-center mb-12 space-y-4">
        <h2 className="text-4xl font-bold text-white">CHOOSE MODE</h2>
        <p className="text-muted-foreground">Select how you want to interact with Zofiya</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        {/* Offline Mode Card */}
        <Link href="/chat?mode=offline" className="group">
          <div className="h-64 flex flex-col items-center justify-center bg-card border border-border rounded-3xl p-8 hover:border-primary transition-all glow-primary/20 group-hover:bg-primary/5 cursor-pointer space-y-4">
            <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
              <BookOpen size={40} />
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-wide">Offline Mode</h3>
              <p className="text-sm text-muted-foreground">School-specific knowledge base and student information.</p>
            </div>
          </div>
        </Link>

        {/* AI Mode Card */}
        <Link href="/chat?mode=ai" className="group">
          <div className="h-64 flex flex-col items-center justify-center bg-card border border-border rounded-3xl p-8 hover:border-accent transition-all glow-accent/20 group-hover:bg-accent/5 cursor-pointer space-y-4">
            <div className="w-20 h-20 rounded-2xl bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
              <Globe size={40} />
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-wide">AI Mode</h3>
              <p className="text-sm text-muted-foreground">Ask anything in the world. Powered by advanced AI.</p>
            </div>
          </div>
        </Link>
      </div>
    </main>
  );
}
