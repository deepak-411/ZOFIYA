
"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, ChevronLeft, Volume2 } from 'lucide-react';
import { RobotAvatar } from '@/components/RobotAvatar';
import { findOfflineAnswer } from '@/lib/offline-data';
import { aiGeneralKnowledgeAssistant } from '@/ai/flows/ai-general-knowledge-assistant';
import { cn } from '@/lib/utils';

export default function ChatPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const mode = searchParams.get('mode') || 'offline';
  
  const [status, setStatus] = useState<'idle' | 'listening' | 'speaking'>('idle');
  const [error, setError] = useState<string | null>(null);
  
  const recognitionRef = useRef<any>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize Web Speech API
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-IN'; // Better for Indian accents

      recognitionRef.current.onresult = async (event: any) => {
        const transcript = event.results[0][0].transcript;
        console.log("Heard:", transcript);
        await handleQuestion(transcript);
      };

      recognitionRef.current.onend = () => {
        if (status === 'listening') {
          setStatus('idle');
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech Recognition Error:", event.error);
        setStatus('idle');
      };
    } else {
      setError("Speech recognition is not supported in this browser.");
    }
  }, [mode, status]);

  const speak = async (text: string) => {
    setStatus('speaking');
    
    // We use the Genkit flow for TTS to get the high-quality human female voice
    // even for offline mode to ensure consistency and quality requested.
    try {
      const response = await aiGeneralKnowledgeAssistant({ question: text });
      if (response.media) {
        const audio = new Audio(response.media);
        audioRef.current = audio;
        audio.onended = () => setStatus('idle');
        await audio.play();
      } else {
        // Fallback to browser TTS if flow fails
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.onend = () => setStatus('idle');
        window.speechSynthesis.speak(utterance);
      }
    } catch (err) {
      console.error("TTS Error:", err);
      // Native fallback
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.onend = () => setStatus('idle');
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleQuestion = async (transcript: string) => {
    if (mode === 'offline') {
      const answer = findOfflineAnswer(transcript);
      if (answer) {
        await speak(answer);
      } else {
        await speak("I'm sorry, I don't have information about that in my offline database. Try asking about our school's chairman, principal, or classrooms.");
      }
    } else {
      try {
        setStatus('speaking'); // Visual hint that AI is processing
        const result = await aiGeneralKnowledgeAssistant({ question: transcript });
        if (result.media) {
          const audio = new Audio(result.media);
          audioRef.current = audio;
          audio.onended = () => setStatus('idle');
          await audio.play();
        }
      } catch (err) {
        console.error("AI Assistant Error:", err);
        await speak("I encountered an error processing your request. Please try again.");
      }
    }
  };

  const toggleListening = () => {
    if (status === 'speaking') {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      window.speechSynthesis.cancel();
      setStatus('idle');
      return;
    }

    if (status === 'listening') {
      recognitionRef.current?.stop();
      setStatus('idle');
    } else {
      setStatus('listening');
      recognitionRef.current?.start();
    }
  };

  return (
    <main className="relative h-screen w-full flex flex-col items-center justify-between bg-background robot-bg p-8 overflow-hidden">
      {/* Top Bar */}
      <div className="w-full flex justify-between items-center relative z-20">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => router.push('/dashboard')}
          className="text-muted-foreground hover:text-white"
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          EXIT
        </Button>
        <div className="flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur-md">
          <div className={cn(
            "w-2 h-2 rounded-full",
            mode === 'ai' ? "bg-accent glow-accent" : "bg-primary glow-primary"
          )} />
          <span className="text-xs font-bold tracking-widest uppercase text-white/80">
            {mode === 'ai' ? 'AI KNOWLEDGE' : 'OFFLINE MODE'}
          </span>
        </div>
      </div>

      {/* Main Interaction Area */}
      <div className="flex-1 flex flex-col items-center justify-center w-full">
        <RobotAvatar status={status} className="mb-12" />
        
        {/* Voice Visualizer effect (Subtle) */}
        {status === 'speaking' && (
          <div className="flex items-center space-x-1 h-8">
            {[...Array(5)].map((_, i) => (
              <div 
                key={i} 
                className="w-1 bg-primary rounded-full animate-bounce" 
                style={{ height: `${Math.random() * 100}%`, animationDelay: `${i * 0.1}s` }} 
              />
            ))}
          </div>
        )}
      </div>

      {/* Control Area */}
      <div className="w-full flex flex-col items-center space-y-6 relative z-20">
        <Button
          onClick={toggleListening}
          className={cn(
            "w-24 h-24 rounded-full transition-all duration-300 flex items-center justify-center border-none",
            status === 'listening' 
              ? "bg-accent text-accent-foreground animate-pulse-mic glow-accent" 
              : status === 'speaking'
                ? "bg-primary text-primary-foreground glow-primary"
                : "bg-white/10 text-white hover:bg-white/20"
          )}
        >
          {status === 'listening' ? <Mic size={40} /> : status === 'speaking' ? <Volume2 size={40} /> : <Mic size={40} />}
        </Button>
        
        <div className="text-center h-4">
          <p className={cn(
            "text-xs font-medium tracking-[0.2em] uppercase transition-opacity duration-300",
            status === 'listening' ? "text-accent opacity-100" : "text-muted-foreground opacity-40"
          )}>
            {status === 'listening' ? 'LISTENING...' : status === 'speaking' ? 'JOFIA IS SPEAKING' : 'TAP TO SPEAK'}
          </p>
        </div>
      </div>

      {/* HD Decorative Background Blur */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className={cn(
          "absolute top-[20%] right-[-10%] w-[400px] h-[400px] rounded-full blur-[120px] transition-colors duration-1000",
          status === 'listening' ? "bg-accent/20" : status === 'speaking' ? "bg-primary/20" : "bg-primary/10"
        )} />
        <div className={cn(
          "absolute bottom-[10%] left-[-10%] w-[300px] h-[300px] rounded-full blur-[100px] transition-colors duration-1000",
          status === 'listening' ? "bg-accent/10" : status === 'speaking' ? "bg-primary/10" : "bg-accent/5"
        )} />
      </div>
    </main>
  );
}
