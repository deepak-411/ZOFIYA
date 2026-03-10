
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
        <div className="animate-float">
          {zofiyaLogo && (
            <Image
              src={zofiyaLogo.imageUrl}
              alt={zofiyaLogo.description}
              data-ai-hint={zofiyaLogo.imageHint}
              width={160}
              height={160}
              className="rounded-3xl border-2 border-primary/30 shadow-[0_0_35px_rgba(25,126,229,0.4)] transition-transform duration-700 hover:scale-110"
            />
          )}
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
            className="w-40 h-40 md:w-48 md:h-48 rounded-full bg-white/5 hover:bg-white/10 border border-white/20 backdrop-blur-xl group transition-all duration-500 flex items-center justify-center shadow-[0_0_60px_rgba(25,126,229,0.3)] hover:shadow-[0_0_80px_rgba(25,126,229,0.5)] active:scale-95 border-none"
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
