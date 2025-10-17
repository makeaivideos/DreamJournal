"use client"

import { useState, useEffect, useRef } from 'react';
import { Bell, X, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AlarmClockProps {
  onDismiss: () => void;
  onOpenDreamJournal: () => void;
}

export function AlarmClock({ onDismiss, onOpenDreamJournal }: AlarmClockProps) {
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const minSwipeDistance = 100;

  useEffect(() => {
    if (typeof window !== 'undefined') {
      audioRef.current = new Audio('/alarm-sound.mp3');
      audioRef.current.loop = true;
      audioRef.current.play().catch(() => {
      });
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      setSwipeDirection('left');
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setTimeout(() => {
        onOpenDreamJournal();
      }, 300);
    } else if (isRightSwipe) {
      setSwipeDirection('right');
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setTimeout(() => {
        onDismiss();
      }, 300);
    }
  };

  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{backgroundColor: '#0d0d0d'}}>
      <div className="absolute inset-0 bg-gradient-radial animate-pulse-slow" style={{background: 'radial-gradient(circle, rgba(0, 255, 200, 0.05), transparent)'}} />
      
      <div 
        className={`relative transition-transform duration-300 ${
          swipeDirection === 'left' ? '-translate-x-full' : 
          swipeDirection === 'right' ? 'translate-x-full' : ''
        }`}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className="flex flex-col items-center space-y-8 select-none">
          <div className="relative">
            <div className="absolute inset-0 blur-3xl rounded-full animate-pulse glow-accent" />
            <Bell className="w-24 h-24 relative z-10" style={{color: '#00ffc8'}} strokeWidth={1.5} />
          </div>
          
          <div className="text-8xl font-light tracking-wider glow-text" style={{color: '#00ffc8'}}>
            {currentTime}
          </div>

          <div className="text-lg font-light tracking-wide" style={{color: '#979797'}}>
            Wake Up
          </div>

          <div className="flex gap-12 mt-12">
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full border-2 flex items-center justify-center" style={{borderColor: '#272727'}}>
                <X className="w-8 h-8" style={{color: '#979797'}} strokeWidth={1.5} />
              </div>
              <div className="text-sm flex items-center gap-2" style={{color: '#979797', opacity: 0.7}}>
                <span>→</span> Swipe Right
              </div>
              <div className="text-xs" style={{color: '#979797', opacity: 0.5}}>Dismiss</div>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full border-2 flex items-center justify-center" style={{borderColor: '#272727'}}>
                <BookOpen className="w-8 h-8" style={{color: '#979797'}} strokeWidth={1.5} />
              </div>
              <div className="text-sm flex items-center gap-2" style={{color: '#979797', opacity: 0.7}}>
                Swipe Left <span>←</span>
              </div>
              <div className="text-xs" style={{color: '#979797', opacity: 0.5}}>Dream Journal</div>
            </div>
          </div>

          <div className="flex gap-4 mt-8">
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                if (audioRef.current) audioRef.current.pause();
                onDismiss();
              }}
              style={{backgroundColor: '#171717', borderColor: '#272727', color: '#979797'}}
              className="hover:bg-white/10"
            >
              Dismiss
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                if (audioRef.current) audioRef.current.pause();
                onOpenDreamJournal();
              }}
              style={{backgroundColor: '#00ffc8', borderColor: '#00ffc8', color: '#0d0d0d'}}
              className="glow-button font-medium"
            >
              Dream Journal
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
