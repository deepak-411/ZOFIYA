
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

      <div className="relative z-10 flex flex-col items-center text-center space-y-12 max-w-2xl w-full">
        {/* Circular HD Logo Container */}
        <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full border-2 border-primary/30 flex flex-col items-center justify-between py-10 px-6 bg-black/40 backdrop-blur-xl shadow-[0_0_60px_rgba(25,126,229,0.3)] animate-float overflow-hidden group">
          {/* Animated decorative ring */}
          <div className="absolute inset-0 border-t-2 border-accent/20 rounded-full animate-spin duration-[15s] opacity-40 pointer-events-none" />
          <div className="absolute inset-[4px] border-b-2 border-primary/10 rounded-full animate-spin-reverse duration-[20s] opacity-30 pointer-events-none" />
          
          {/* Top Text: ZOFIYA */}
          <div className="z-10 text-2xl md:text-3xl font-black tracking-[0.3em] bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-purple-400 drop-shadow-sm">
            ZOFIYA
          </div>

          {/* Center: Robot Image */}
          <div className="relative z-10 w-32 h-32 md:w-40 md:h-40 transform transition-transform duration-700 group-hover:scale-110">
            {zofiyaLogo && (
              <Image
                src={zofiyaLogo.imageUrl}
                alt="Robot HD Logo"
                data-ai-hint="robot head hd"
                fill
                className="rounded-full object-cover border-4 border-white/5 shadow-2xl"
              />
            )}
            {/* Overlay glow on robot */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/20 to-transparent pointer-events-none" />
          </div>

          {/* Bottom Text: DEEPAK KUMAR */}
          <div className="z-10 text-[10px] md:text-xs font-black tracking-[0.4em] text-white/50 uppercase">
            DEEPAK KUMAR
          </div>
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
            className="w-40 h-40 md:w-44 md:h-44 rounded-full bg-white/5 hover:bg-white/10 border border-white/20 backdrop-blur-xl group transition-all duration-500 flex items-center justify-center shadow-[0_0_60px_rgba(25,126,229,0.2)] hover:shadow-[0_0_80px_rgba(25,126,229,0.4)] active:scale-95 border-none"
          >
            <span className="text-3xl md:text-4xl font-black tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-purple-400">
              ENTER
            </span>
          </Button>
        </Link>
      </div>
    </main>
  );
}
