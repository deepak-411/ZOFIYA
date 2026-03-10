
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
        {/* Professional Compact Circular Logo */}
        <div className="relative w-44 h-44 md:w-48 md:h-48 rounded-full border border-primary/40 flex flex-col items-center justify-between py-6 px-4 bg-black/60 backdrop-blur-2xl shadow-[0_0_40px_rgba(25,126,229,0.2)] animate-float overflow-hidden group">
          {/* Subtle animated decorative ring */}
          <div className="absolute inset-0 border-t border-accent/30 rounded-full animate-spin duration-[20s] opacity-30 pointer-events-none" />
          
          {/* Top Text: ZOFIYA */}
          <div className="z-10 text-lg md:text-xl font-black tracking-[0.2em] bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-purple-400">
            ZOFIYA
          </div>

          {/* Center: Robot Image (HD Small) */}
          <div className="relative z-10 w-20 h-20 md:w-24 md:h-24 transform transition-transform duration-700 group-hover:scale-110">
            {zofiyaLogo && (
              <Image
                src={zofiyaLogo.imageUrl}
                alt="Robot HD Logo"
                data-ai-hint="robot head hd"
                fill
                className="rounded-full object-cover border-2 border-white/10 shadow-xl"
              />
            )}
            {/* Soft inner glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/10 to-transparent pointer-events-none" />
          </div>

          {/* Bottom Text: DEEPAK KUMAR */}
          <div className="z-10 text-[8px] md:text-[9px] font-bold tracking-[0.3em] text-white/40 uppercase">
            DEEPAK KUMAR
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

        {/* Circular Enter Button (Balanced Small) */}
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
