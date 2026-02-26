"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function WelcomePage() {
  return (
    <main className="relative h-screen w-full flex flex-col items-center justify-center bg-background robot-bg p-6 overflow-hidden">
      {/* Background HD Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/10 rounded-full blur-[150px]" />

      <div className="relative z-10 flex flex-col items-center text-center space-y-8 max-w-2xl">
        <div className="animate-float">
          <Image
            src="https://mychildmate.in/AdmissionForm/img/holywritlogo_512_512.png"
            alt="Holy Writ School Logo"
            width={180}
            height={180}
            className="drop-shadow-[0_0_25px_rgba(25,126,229,0.5)]"
          />
        </div>

        <div className="space-y-2">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white">
            JOFIA <span className="text-accent">ROBOT</span>
          </h1>
          <p className="text-xl text-muted-foreground font-light tracking-widest uppercase">
            Holy Writ High School & Junior College
          </p>
        </div>

        <Link href="/dashboard" passHref>
          <Button 
            size="lg" 
            className="h-16 px-12 text-lg font-semibold rounded-full bg-primary hover:bg-primary/90 glow-primary border-none group transition-all"
          >
            ENTER
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>

      {/* Footer Branding */}
      <div className="absolute bottom-10 text-muted-foreground/40 text-sm font-medium">
        POWERED BY ARTIFICIAL INTELLIGENCE
      </div>
    </main>
  );
}
