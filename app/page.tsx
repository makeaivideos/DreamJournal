"use client"

import { useState, useEffect } from 'react';
import { Moon, Clock, BookOpen, History, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { AlarmClock } from '@/components/alarm-clock';
import { DreamJournal } from '@/components/dream-journal';
import { Input } from '@/components/ui/input';

type View = 'home' | 'alarm' | 'journal' | 'history' | 'settings';

export default function Home() {
  const [view, setView] = useState<View>('home');
  const [alarmTime, setAlarmTime] = useState<string>('07:00');
  const [isAlarmSet, setIsAlarmSet] = useState(false);
  const [dreamHistory, setDreamHistory] = useState<any[]>([]);

  useEffect(() => {
    const savedAlarm = localStorage.getItem('alarmTime');
    const alarmEnabled = localStorage.getItem('alarmEnabled');
    
    if (savedAlarm) setAlarmTime(savedAlarm);
    if (alarmEnabled === 'true') setIsAlarmSet(true);

    const dreams = JSON.parse(localStorage.getItem('dreams') || '[]');
    setDreamHistory(dreams);

    const checkAlarm = setInterval(() => {
      if (alarmEnabled === 'true' && savedAlarm) {
        const now = new Date();
        const [hours, minutes] = savedAlarm.split(':');
        const alarmDate = new Date();
        alarmDate.setHours(parseInt(hours), parseInt(minutes), 0);

        const diff = Math.abs(now.getTime() - alarmDate.getTime());
        if (diff < 30000) {
          setView('alarm');
          localStorage.setItem('alarmEnabled', 'false');
          setIsAlarmSet(false);
        }
      }
    }, 1000);

    return () => clearInterval(checkAlarm);
  }, []);

  const handleSetAlarm = () => {
    localStorage.setItem('alarmTime', alarmTime);
    localStorage.setItem('alarmEnabled', 'true');
    setIsAlarmSet(true);
  };

  const handleDisableAlarm = () => {
    localStorage.setItem('alarmEnabled', 'false');
    setIsAlarmSet(false);
  };

  if (view === 'alarm') {
    return (
      <AlarmClock
        onDismiss={() => setView('home')}
        onOpenDreamJournal={() => setView('journal')}
      />
    );
  }

  if (view === 'journal') {
    return <DreamJournal onBack={() => setView('home')} />;
  }

  if (view === 'history') {
    return (
      <div className="min-h-screen p-6" style={{backgroundColor: '#0d0d0d', color: '#979797'}}>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-light glow-text" style={{color: '#00ffc8'}}>Dream History</h1>
            <Button
              variant="ghost"
              onClick={() => setView('home')}
              className="hover:bg-white/5"
              style={{color: '#979797'}}
            >
              Back
            </Button>
          </div>

          {dreamHistory.length === 0 ? (
            <Card className="backdrop-blur-sm p-12 text-center" style={{backgroundColor: '#171717', borderColor: '#272727'}}>
              <Moon className="w-16 h-16 mx-auto mb-4" style={{color: '#00ffc8', opacity: 0.3}} strokeWidth={1} />
              <p className="text-lg" style={{color: '#979797', opacity: 0.7}}>No dreams recorded yet</p>
              <p className="mt-2" style={{color: '#979797', opacity: 0.5}}>Start your journey by recording your first dream</p>
            </Card>
          ) : (
            <div className="space-y-4">
              {dreamHistory.map((dream, index) => (
                <Card key={index} className="backdrop-blur-sm p-6" style={{backgroundColor: '#171717', borderColor: '#272727'}}>
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-sm" style={{color: '#979797', opacity: 0.7}}>
                      {new Date(dream.date).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                    {dream.interpretation?.emotionalTone !== 'neutral' && (
                      <span className="text-xs px-3 py-1 rounded-full border capitalize" style={{backgroundColor: '#171717', borderColor: '#00ffc8', color: '#00ffc8'}}>
                        {dream.interpretation.emotionalTone}
                      </span>
                    )}
                  </div>
                  <p className="leading-relaxed line-clamp-3" style={{color: '#979797'}}>{dream.text}</p>
                  {dream.interpretation?.matchedSymbols?.length > 0 && (
                    <div className="mt-3 text-sm" style={{color: '#979797', opacity: 0.6}}>
                      {dream.interpretation.matchedSymbols.length} symbol{dream.interpretation.matchedSymbols.length > 1 ? 's' : ''} interpreted
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (view === 'settings') {
    return (
      <div className="min-h-screen p-6" style={{backgroundColor: '#0d0d0d', color: '#979797'}}>
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-light glow-text" style={{color: '#00ffc8'}}>Alarm Settings</h1>
            <Button
              variant="ghost"
              onClick={() => setView('home')}
              className="hover:bg-white/5"
              style={{color: '#979797'}}
            >
              Back
            </Button>
          </div>

          <Card className="backdrop-blur-sm p-8 space-y-6" style={{backgroundColor: '#171717', borderColor: '#272727'}}>
            <div className="space-y-3">
              <label className="text-lg font-light" style={{color: '#979797'}}>Alarm Time</label>
              <Input
                type="time"
                value={alarmTime}
                onChange={(e) => setAlarmTime(e.target.value)}
                className="text-2xl p-6"
                style={{backgroundColor: '#0d0d0d', borderColor: '#272727', color: '#979797'}}
              />
            </div>

            <div className="flex items-center justify-between py-4 border-t" style={{borderColor: '#272727'}}>
              <span style={{color: '#979797'}}>Alarm Status</span>
              <span className={`px-4 py-2 rounded-full ${isAlarmSet ? 'font-medium' : ''}`} style={{backgroundColor: isAlarmSet ? '#00ffc8' : '#171717', color: isAlarmSet ? '#0d0d0d' : '#979797'}}>
                {isAlarmSet ? 'Enabled' : 'Disabled'}
              </span>
            </div>

            <div className="flex gap-4 pt-4">
              <Button
                onClick={handleSetAlarm}
                disabled={isAlarmSet}
                className="flex-1 glow-button disabled:opacity-30"
                style={{backgroundColor: '#00ffc8', color: '#0d0d0d'}}
              >
                Set Alarm
              </Button>
              <Button
                onClick={handleDisableAlarm}
                disabled={!isAlarmSet}
                variant="outline"
                className="flex-1 hover:bg-white/10 disabled:opacity-30"
                style={{backgroundColor: '#171717', borderColor: '#272727', color: '#979797'}}
              >
                Disable
              </Button>
            </div>

            {isAlarmSet && (
              <p className="text-center text-sm pt-4" style={{color: '#979797', opacity: 0.7}}>
                Alarm set for {alarmTime}
              </p>
            )}
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden" style={{backgroundColor: '#0d0d0d', color: '#979797'}}>
      <div className="absolute inset-0 bg-gradient-radial" style={{background: 'radial-gradient(circle, rgba(0, 255, 200, 0.05), transparent)'}} />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl animate-float" style={{backgroundColor: 'rgba(0, 255, 200, 0.03)'}} />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl animate-float-delayed" style={{backgroundColor: 'rgba(0, 255, 200, 0.03)'}} />
      
      <div className="relative z-10 p-6 max-w-6xl mx-auto">
        <div className="text-center space-y-6 pt-20 pb-16">
          <div className="relative inline-block">
            <div className="absolute inset-0 rounded-full animate-pulse-slow glow-accent" />
            <Moon className="w-24 h-24 relative z-10 mx-auto" style={{color: '#00ffc8'}} strokeWidth={1} />
          </div>
          
          <h1 className="text-6xl font-light tracking-wide glow-text" style={{color: '#00ffc8'}}>
            Dream Interpreter
          </h1>
          
          <p className="text-xl font-light max-w-2xl mx-auto leading-relaxed" style={{color: '#979797', opacity: 0.8}}>
            Unlock the hidden meanings of your dreams with insights from therapists and sleep experts
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-16">
          <Card 
            className="backdrop-blur-sm p-8 hover:bg-white/10 transition-all cursor-pointer group"
            style={{backgroundColor: '#171717', borderColor: '#272727'}}
            onClick={() => setView('settings')}
          >
            <Clock className="w-12 h-12 mb-4 group-hover:opacity-100 transition-opacity" style={{color: '#979797', opacity: 0.7}} strokeWidth={1} />
            <h3 className="text-2xl font-light mb-3" style={{color: '#00ffc8'}}>Alarm Clock</h3>
            <p className="leading-relaxed" style={{color: '#979797', opacity: 0.8}}>
              Set your wake-up alarm. Swipe right to dismiss or left to journal your dreams.
            </p>
            {isAlarmSet && (
              <div className="mt-4 inline-block px-4 py-2 rounded-full" style={{backgroundColor: '#272727'}}>
                <span className="text-sm" style={{color: '#00ffc8'}}>Alarm set for {alarmTime}</span>
              </div>
            )}
          </Card>

          <Card 
            className="backdrop-blur-sm p-8 hover:bg-white/10 transition-all cursor-pointer group"
            style={{backgroundColor: '#171717', borderColor: '#272727'}}
            onClick={() => setView('journal')}
          >
            <BookOpen className="w-12 h-12 mb-4 group-hover:opacity-100 transition-opacity" style={{color: '#979797', opacity: 0.7}} strokeWidth={1} />
            <h3 className="text-2xl font-light mb-3" style={{color: '#00ffc8'}}>Dream Journal</h3>
            <p className="leading-relaxed" style={{color: '#979797', opacity: 0.8}}>
              Record your dreams and receive personalized interpretations based on psychological research.
            </p>
          </Card>

          <Card 
            className="backdrop-blur-sm p-8 hover:bg-white/10 transition-all cursor-pointer group"
            style={{backgroundColor: '#171717', borderColor: '#272727'}}
            onClick={() => setView('history')}
          >
            <History className="w-12 h-12 mb-4 group-hover:opacity-100 transition-opacity" style={{color: '#979797', opacity: 0.7}} strokeWidth={1} />
            <h3 className="text-2xl font-light mb-3" style={{color: '#00ffc8'}}>Dream History</h3>
            <p className="leading-relaxed" style={{color: '#979797', opacity: 0.8}}>
              Review your past dreams and their interpretations to discover patterns over time.
            </p>
            {dreamHistory.length > 0 && (
              <div className="mt-4 text-sm" style={{color: '#979797', opacity: 0.7}}>
                {dreamHistory.length} dream{dreamHistory.length > 1 ? 's' : ''} recorded
              </div>
            )}
          </Card>

          <Card className="backdrop-blur-sm p-8" style={{backgroundColor: '#171717', borderColor: '#272727'}}>
            <Settings className="w-12 h-12 mb-4" style={{color: '#979797', opacity: 0.7}} strokeWidth={1} />
            <h3 className="text-2xl font-light mb-3" style={{color: '#00ffc8'}}>Expert Insights</h3>
            <p className="leading-relaxed" style={{color: '#979797', opacity: 0.8}}>
              Interpretations based on research from clinical psychologists, sleep therapists, and dream researchers.
            </p>
          </Card>
        </div>

        <div className="mt-16 text-center">
          <Button
            onClick={() => setView('journal')}
            size="lg"
            className="text-lg px-8 py-6 glow-button"
            style={{backgroundColor: '#00ffc8', color: '#0d0d0d'}}
          >
            Start Journaling
          </Button>
        </div>
      </div>
    </div>
  );
}
