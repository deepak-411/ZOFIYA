
"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function WelcomePage() {
  const zofiyaLogo = PlaceHolderImages.find(img => img.id === 'zofiya-logo');

  return (
    <main className="relative h-screen w-full flex flex-col items-center justify-center bg-background robot-bg p-6 overflow-hidden">
      {/* Background HD Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/10 rounded-full blur-[150px]" />

      <div className="relative z-10 flex flex-col items-center text-center space-y-8 max-w-2xl w-full">
        {/* Professional Circular Seal Logo */}
        <div className="relative w-40 h-40 md:w-44 md:h-44 flex items-center justify-center group">
          {/* Animated Glow Ring */}
          <div className="absolute inset-0 rounded-full border border-primary/20 bg-black/40 backdrop-blur-xl shadow-[0_0_30px_rgba(25,126,229,0.2)]" />
          <div className="absolute inset-0 border border-accent/20 rounded-full animate-spin duration-[30s] opacity-40 pointer-events-none" />
          
          {/* SVG for Curved Text */}
          <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full z-20 pointer-events-none">
            <defs>
              <path id="topTextPath" d="M 40,100 A 60,60 0 0,1 160,100" />
              <path id="bottomTextPath" d="M 40,110 A 60,60 0 0,0 160,110" />
              <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(var(--primary))" />
                <stop offset="50%" stopColor="hsl(var(--accent))" />
                <stop offset="100%" stopColor="#c084fc" />
              </linearGradient>
            </defs>
            
            {/* Top Text: ZOFIYA */}
            <text className="text-[18px] font-black tracking-[0.3em] uppercase">
              <textPath href="#topTextPath" startOffset="50%" textAnchor="middle" fill="url(#textGradient)">
                ZOFIYA
              </textPath>
            </text>
            
            {/* Bottom Text: DEEPAK KUMAR */}
            <text className="text-[9px] font-bold tracking-[0.4em] uppercase fill-white/40">
              <textPath href="#bottomTextPath" startOffset="50%" textAnchor="middle">
                DEEPAK KUMAR
              </textPath>
            </text>
          </svg>

          {/* Center: Robot Image (HD) */}
          <div className="relative z-10 w-24 h-24 md:w-28 md:h-28 transform transition-transform duration-700 group-hover:scale-110">
            {zofiyaLogo && (
              <Image
                src={zofiyaLogo.imageUrl}
                alt="Zofiya Robot Logo"
                data-ai-hint="robot cyborg"
                fill
                className="rounded-full object-cover border-2 border-white/10 shadow-xl"
              />
            )}
            {/* Soft inner glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/20 to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Main Title */}
        <div className="space-y-2">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-purple-400">
              ZOFIYA
            </span>
          </h1>
        </div>

        {/* Circular Enter Button */}
        <Link href="/dashboard" passHref className="mt-4">
          <Button 
            className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-xl group transition-all duration-500 flex items-center justify-center shadow-[0_0_40px_rgba(25,126,229,0.15)] hover:shadow-[0_0_60px_rgba(25,126,229,0.3)] active:scale-95 border-none"
          >
            <span className="text-xl md:text-2xl font-black tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-purple-400">
              ENTER
            </span>
          </Button>
        </Link>
      </div>
    </main>
  );
}
