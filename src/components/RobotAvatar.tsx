"use client";

import React from 'react';
import { cn } from '@/lib/utils';

interface RobotAvatarProps {
  status: 'idle' | 'listening' | 'speaking';
  className?: string;
}

export const RobotAvatar: React.FC<RobotAvatarProps> = ({ status, className }) => {
  return (
    <div className={cn("relative w-64 h-64 flex items-center justify-center", className)}>
      {/* Glow effect */}
      <div className={cn(
        "absolute inset-0 rounded-full blur-3xl transition-colors duration-500 opacity-20",
        status === 'listening' ? "bg-accent" : status === 'speaking' ? "bg-primary" : "bg-blue-400"
      )} />

      {/* Robot SVG */}
      <svg
        viewBox="0 0 200 200"
        className={cn(
          "w-full h-full drop-shadow-2xl transition-transform duration-500",
          status === 'idle' ? "animate-float" : "scale-105"
        )}
      >
        {/* Head */}
        <rect x="60" y="40" width="80" height="70" rx="20" fill="#2A3139" stroke="#197EE5" strokeWidth="4" />
        
        {/* Face/Screen */}
        <rect x="70" y="50" width="60" height="40" rx="10" fill="#15191D" />
        
        {/* Eyes */}
        <circle 
          cx="85" cy="70" r="4" 
          fill={status === 'listening' ? "#4DE3E3" : status === 'speaking' ? "#197EE5" : "#4DE3E3"} 
          className={cn(status === 'listening' && "animate-pulse")}
        />
        <circle 
          cx="115" cy="70" r="4" 
          fill={status === 'listening' ? "#4DE3E3" : status === 'speaking' ? "#197EE5" : "#4DE3E3"} 
          className={cn(status === 'listening' && "animate-pulse")}
        />
        
        {/* Mouth/Waves */}
        {status === 'speaking' ? (
          <path
            d="M 85 85 Q 100 95 115 85"
            stroke="#197EE5"
            strokeWidth="2"
            fill="none"
            className="animate-pulse"
          />
        ) : (
          <line x1="90" y1="85" x2="110" y2="85" stroke="#4DE3E3" strokeWidth="2" opacity="0.5" />
        )}

        {/* Neck */}
        <rect x="90" y="110" width="20" height="10" fill="#2A3139" />
        
        {/* Body */}
        <path
          d="M 50 120 L 150 120 L 160 180 L 40 180 Z"
          fill="#2A3139"
          stroke="#197EE5"
          strokeWidth="4"
        />
        
        {/* Center Logo Area */}
        <circle cx="100" cy="150" r="15" fill="#15191D" stroke="#4DE3E3" strokeWidth="2" />
        <path d="M 95 145 L 105 155 M 105 145 L 95 155" stroke="#4DE3E3" strokeWidth="2" />
      </svg>
    </div>
  );
};
