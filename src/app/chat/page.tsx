"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Mic, ChevronLeft, Volume2 } from 'lucide-react';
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
  const modeRef = useRef(mode);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  const speak = async (text: string) => {
    setStatus('speaking');
    
    try {
      const response = await aiGeneralKnowledgeAssistant({ question: text });
      if (response.media) {
        const audio = new Audio(response.media);
        audioRef.current = audio;
        audio.onended = () => {
          setStatus('idle');
          audioRef.current = null;
        };
        audio.onerror = () => {
          setStatus('idle');
          audioRef.current = null;
        };
        await audio.play();
      } else {
        throw new Error("No media returned from TTS");
      }
    } catch (err) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.onend = () => setStatus('idle');
      utterance.onerror = () => setStatus('idle');
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleQuestion = async (transcript: string) => {
    const currentMode = modeRef.current;
    if (currentMode === 'offline') {
      const answer = findOfflineAnswer(transcript);
      if (answer) {
        await speak(answer);
      } else {
        await speak("I'm sorry, I don't have information about that in my offline database. Try asking about our school's chairman, principal, or classrooms.");
      }
    } else {
      try {
        setStatus('speaking');
        const result = await aiGeneralKnowledgeAssistant({ question: transcript });
        
        if (result.media) {
          const audio = new Audio(result.media);
          audioRef.current = audio;
          audio.onended = () => {
            setStatus('idle');
            audioRef.current = null;
          };
          audio.onerror = () => {
            speak(result.answerText);
          };
          await audio.play();
        } else if (result.answerText) {
          speak(result.answerText);
        }
      } catch (err) {
        await speak("I encountered a technical error processing your request. Please try again.");
      }
    }
  };

  const handleQuestionRef = useRef(handleQuestion);
  handleQuestionRef.current = handleQuestion;

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-IN';

      recognition.onresult = async (event: any) => {
        const transcript = event.results[0][0].transcript;
        await handleQuestionRef.current(transcript);
      };

      recognition.onend = () => {
        setStatus(prev => prev === 'listening' ? 'idle' : prev);
      };

      recognition.onerror = (event: any) => {
        if (event.error === 'aborted' || event.error === 'no-speech') {
          setStatus('idle');
          return;
        }
        setStatus('idle');
      };

      recognitionRef.current = recognition;
    } else {
      setError("Speech recognition is not supported in this browser.");
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {}
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      window.speechSynthesis.cancel();
    };
  }, []);

  const toggleListening = () => {
    if (status === 'speaking') {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.onended = null;
        audioRef.current = null;
      }
      window.speechSynthesis.cancel();
      setStatus('idle');
      return;
    }

    if (status === 'listening') {
      try {
        recognitionRef.current?.stop();
      } catch (e) {}
      setStatus('idle');
    } else {
      setStatus('listening');
      try {
        recognitionRef.current?.start();
      } catch (err: any) {
        if (err.name !== 'InvalidStateError') {
          setStatus('idle');
        }
      }
    }
  };

  return (
    <main className="relative h-screen w-full flex flex-col items-center justify-between bg-background robot-bg p-8 overflow-hidden">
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

      <div className="flex-1 flex flex-col items-center justify-center w-full">
        {error ? (
          <div className="bg-destructive/10 border border-destructive/20 text-destructive p-6 rounded-2xl text-center max-w-md animate-in fade-in zoom-in duration-300">
            <h3 className="text-xl font-bold mb-2">ACCESS DENIED</h3>
            <p className="text-sm opacity-80">{error}</p>
          </div>
        ) : (
          <RobotAvatar status={status} className="mb-12" />
        )}
        
        {status === 'speaking' && (
          <div className="flex items-center space-x-1 h-8">
            {[...Array(5)].map((_, i) => (
              <div 
                key={i} 
                className="w-1 bg-primary rounded-full animate-bounce" 
                style={{ height: `${20 + Math.random() * 60}%`, animationDelay: `${i * 0.1}s` }} 
              />
            ))}
          </div>
        )}
      </div>

      <div className="w-full flex flex-col items-center space-y-6 relative z-20">
        <Button
          onClick={toggleListening}
          disabled={!!error}
          className={cn(
            "w-24 h-24 rounded-full transition-all duration-300 flex items-center justify-center border-none shadow-2xl",
            status === 'listening' 
              ? "bg-accent text-accent-foreground animate-pulse-mic glow-accent" 
              : status === 'speaking'
                ? "bg-primary text-primary-foreground glow-primary scale-110"
                : "bg-white/10 text-white hover:bg-white/20 active:scale-95"
          )}
        >
          {status === 'listening' ? <Mic size={40} /> : status === 'speaking' ? <Volume2 size={40} /> : <Mic size={40} />}
        </Button>
        
        <div className="text-center h-4">
          <p className={cn(
            "text-xs font-medium tracking-[0.2em] uppercase transition-all duration-300",
            status === 'listening' ? "text-accent opacity-100 translate-y-0" : 
            status === 'speaking' ? "text-primary opacity-100 translate-y-0" :
            "text-muted-foreground opacity-40 translate-y-2"
          )}>
            {status === 'listening' ? 'LISTENING...' : status === 'speaking' ? 'ZOFIYA IS SPEAKING' : 'TAP TO SPEAK'}
          </p>
        </div>
      </div>

      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className={cn(
          "absolute top-[20%] right-[-10%] w-[400px] h-[400px] rounded-full blur-[120px] transition-all duration-1000",
          status === 'listening' ? "bg-accent/30" : status === 'speaking' ? "bg-primary/30" : "bg-primary/10"
        )} />
        <div className={cn(
          "absolute bottom-[10%] left-[-10%] w-[300px] h-[300px] rounded-full blur-[100px] transition-all duration-1000",
          status === 'listening' ? "bg-accent/20" : status === 'speaking' ? "bg-primary/20" : "bg-accent/5"
        )} />
      </div>
    </main>
  );
}
