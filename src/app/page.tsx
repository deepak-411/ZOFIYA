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
        {/* Professional Circular Seal Logo - Reduced Size, Bigger Text */}
        <div className="relative w-32 h-32 md:w-40 md:h-40 flex items-center justify-center group">
          {/* Animated Colorful Gradient Ring */}
          <div className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-tr from-primary via-accent to-purple-500 animate-pulse shadow-[0_0_30px_rgba(25,126,229,0.2)]">
            <div className="w-full h-full rounded-full bg-black/70 backdrop-blur-2xl" />
          </div>
          
          <div className="absolute inset-[4px] border border-white/10 rounded-full" />
          
          {/* SVG for Curved Text */}
          <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full z-20 pointer-events-none">
            <defs>
              {/* Path for top text (ZOFIYA) - Closer to rim */}
              <path id="topTextPath" d="M 30,100 A 70,70 0 0,1 170,100" />
              {/* Path for bottom text (DEEPAK KUMAR) - Closer to rim */}
              <path id="bottomTextPath" d="M 30,100 A 70,70 0 0,0 170,100" />
              
              <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#60a5fa" /> {/* blue-400 */}
                <stop offset="33%" stopColor="#22d3ee" /> {/* cyan-400 */}
                <stop offset="66%" stopColor="#a78bfa" /> {/* violet-400 */}
                <stop offset="100%" stopColor="#f472b6" /> {/* pink-400 */}
              </linearGradient>
            </defs>
            
            {/* Top Text: ZOFIYA - Much Larger */}
            <text className="text-[26px] font-black tracking-[0.2em] uppercase">
              <textPath href="#topTextPath" startOffset="50%" textAnchor="middle" fill="url(#textGradient)">
                ZOFIYA
              </textPath>
            </text>
            
            {/* Bottom Text: DEEPAK KUMAR - Larger */}
            <text className="text-[10px] font-bold tracking-[0.35em] uppercase">
              <textPath href="#bottomTextPath" startOffset="50%" textAnchor="middle" dominantBaseline="hanging" fill="rgba(255,255,255,0.7)">
                DEEPAK KUMAR
              </textPath>
            </text>
          </svg>

          {/* Center: Robot Image (HD) - Adjusted for smaller circle */}
          <div className="relative z-10 w-16 h-16 md:w-20 md:h-20 transform transition-transform duration-700 group-hover:scale-110">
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
            className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-xl group transition-all duration-500 flex items-center justify-center shadow-[0_0_30px_rgba(25,126,229,0.15)] hover:shadow-[0_0_50px_rgba(25,126,229,0.3)] active:scale-95 border-none"
          >
            <span className="text-xs md:text-sm font-black tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-purple-400">
              ENTER
            </span>
          </Button>
        </Link>
      </div>
    </main>
  );
}
