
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
        {/* Professional Circular Seal Logo - Reduced Size */}
        <div className="relative w-36 h-36 md:w-44 md:h-44 flex items-center justify-center group">
          {/* Animated Colorful Gradient Ring */}
          <div className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-tr from-primary via-accent to-purple-500 animate-pulse shadow-[0_0_30px_rgba(25,126,229,0.2)]">
            <div className="w-full h-full rounded-full bg-black/60 backdrop-blur-2xl" />
          </div>
          
          <div className="absolute inset-[3px] border border-white/10 rounded-full" />
          
          {/* SVG for Curved Text */}
          <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full z-20 pointer-events-none">
            <defs>
              {/* Path for top text (ZOFIYA) */}
              <path id="topTextPath" d="M 40,100 A 60,60 0 0,1 160,100" />
              {/* Path for bottom text (DEEPAK KUMAR) */}
              <path id="bottomTextPath" d="M 40,100 A 60,60 0 0,0 160,100" />
              
              <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" /> {/* blue-500 */}
                <stop offset="33%" stopColor="#06b6d4" /> {/* cyan-500 */}
                <stop offset="66%" stopColor="#8b5cf6" /> {/* violet-500 */}
                <stop offset="100%" stopColor="#ec4899" /> {/* pink-500 */}
              </linearGradient>
            </defs>
            
            {/* Top Text: ZOFIYA */}
            <text className="text-[14px] font-black tracking-[0.25em] uppercase">
              <textPath href="#topTextPath" startOffset="50%" textAnchor="middle" fill="url(#textGradient)">
                ZOFIYA
              </textPath>
            </text>
            
            {/* Bottom Text: DEEPAK KUMAR */}
            <text className="text-[7px] font-bold tracking-[0.3em] uppercase">
              <textPath href="#bottomTextPath" startOffset="50%" textAnchor="middle" dominantBaseline="hanging" fill="rgba(255,255,255,0.6)">
                DEEPAK KUMAR
              </textPath>
            </text>
          </svg>

          {/* Center: Robot Image (HD) - Reduced Size */}
          <div className="relative z-10 w-18 h-18 md:w-22 md:h-22 transform transition-transform duration-700 group-hover:scale-110">
            {zofiyaLogo && (
              <Image
                src={zofiyaLogo.imageUrl}
                alt="Zofiya Robot Logo"
                data-ai-hint="robot cyborg"
                fill
                className="rounded-full object-cover border-2 border-white/20 shadow-2xl"
              />
            )}
            {/* Soft inner glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/40 to-transparent mix-blend-overlay pointer-events-none" />
          </div>
        </div>

        {/* Main Title */}
        <div className="space-y-2">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-accent to-purple-400">
              ZOFIYA
            </span>
          </h1>
        </div>

        {/* Circular Enter Button */}
        <Link href="/dashboard" passHref className="mt-4">
          <Button 
            className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-xl group transition-all duration-500 flex items-center justify-center shadow-[0_0_30px_rgba(25,126,229,0.15)] hover:shadow-[0_0_50px_rgba(25,126,229,0.3)] active:scale-95 border-none"
          >
            <span className="text-sm md:text-base font-black tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-purple-400">
              ENTER
            </span>
          </Button>
        </Link>
      </div>
    </main>
  );
}
