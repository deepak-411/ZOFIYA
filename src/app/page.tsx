"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function WelcomePage() {
  return (
    <main className="relative h-screen w-full flex flex-col items-center justify-center bg-background robot-bg p-6 overflow-hidden">
      {/* Background HD Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/10 rounded-full blur-[150px]" />

      <div className="relative z-10 flex flex-col items-center text-center space-y-12 max-w-2xl w-full">
        <div className="animate-float">
          <Image
            src="https://mychildmate.in/AdmissionForm/img/holywritlogo_512_512.png"
            alt="Zofiya Logo"
            width={180}
            height={180}
            className="drop-shadow-[0_0_25px_rgba(25,126,229,0.5)]"
          />
        </div>

        <div className="space-y-4">
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-none">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-purple-400">
              ZOFIYA
            </span>
          </h1>
        </div>

        <Link href="/dashboard" passHref className="mt-8">
          <Button 
            className="w-48 h-48 md:w-56 md:h-56 rounded-full bg-white/5 hover:bg-white/10 border border-white/20 backdrop-blur-xl group transition-all duration-500 flex items-center justify-center shadow-[0_0_60px_rgba(25,126,229,0.3)] hover:shadow-[0_0_80px_rgba(25,126,229,0.5)] active:scale-95 border-none"
          >
            <span className="text-4xl md:text-5xl font-black tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-purple-400">
              ENTER
            </span>
          </Button>
        </Link>
      </div>
    </main>
  );
}
