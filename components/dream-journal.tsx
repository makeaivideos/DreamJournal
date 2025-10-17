"use client"

import { useState } from 'react';
import { Moon, Sparkles, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { interpretDream, type DreamSymbol } from '@/lib/dream-data';

interface DreamJournalProps {
  onBack: () => void;
}

export function DreamJournal({ onBack }: DreamJournalProps) {
  const [dreamText, setDreamText] = useState('');
  const [interpretation, setInterpretation] = useState<{
    matchedSymbols: DreamSymbol[];
    generalInsight: string;
    emotionalTone: string;
  } | null>(null);
  const [savedDreams, setSavedDreams] = useState<Array<{
    text: string;
    date: string;
    interpretation: any;
  }>>([]);

  const handleSave = () => {
    if (!dreamText.trim()) return;

    const result = interpretDream(dreamText);
    setInterpretation(result);

    const newDream = {
      text: dreamText,
      date: new Date().toISOString(),
      interpretation: result
    };

    const existingDreams = JSON.parse(localStorage.getItem('dreams') || '[]');
    const updatedDreams = [newDream, ...existingDreams];
    localStorage.setItem('dreams', JSON.stringify(updatedDreams));
    
    setSavedDreams(updatedDreams);
  };

  const handleNewEntry = () => {
    setDreamText('');
    setInterpretation(null);
  };

  if (interpretation) {
    return (
      <div className="min-h-screen p-6" style={{backgroundColor: '#0d0d0d', color: '#979797'}}>
        <div className="max-w-3xl mx-auto">
          <Button
            variant="ghost"
            onClick={handleNewEntry}
            className="mb-6 hover:bg-white/5"
            style={{color: '#979797'}}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            New Entry
          </Button>

          <div className="space-y-8">
            <div className="text-center space-y-4">
              <div className="relative inline-block">
                <div className="absolute inset-0 blur-2xl rounded-full glow-accent" />
                <Sparkles className="w-16 h-16 relative z-10 mx-auto" style={{color: '#00ffc8'}} strokeWidth={1} />
              </div>
              <h2 className="text-3xl font-light glow-text" style={{color: '#00ffc8'}}>Dream Interpretation</h2>
            </div>

            <Card className="backdrop-blur-sm p-6" style={{backgroundColor: '#171717', borderColor: '#272727'}}>
              <h3 className="text-xl font-light mb-4" style={{color: '#00ffc8'}}>Your Dream</h3>
              <p className="leading-relaxed" style={{color: '#979797'}}>{dreamText}</p>
            </Card>

            <Card className="backdrop-blur-sm p-6" style={{backgroundColor: '#171717', borderColor: '#272727'}}>
              <h3 className="text-xl font-light mb-4" style={{color: '#00ffc8'}}>General Insight</h3>
              <p className="leading-relaxed" style={{color: '#979797'}}>{interpretation.generalInsight}</p>
              {interpretation.emotionalTone !== 'neutral' && (
                <div className="mt-4 inline-block px-4 py-2 rounded-full border" style={{backgroundColor: '#171717', borderColor: '#00ffc8'}}>
                  <span className="text-sm" style={{color: '#979797'}}>Emotional tone: </span>
                  <span className="text-sm capitalize" style={{color: '#00ffc8'}}>{interpretation.emotionalTone}</span>
                </div>
              )}
            </Card>

            {interpretation.matchedSymbols.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-2xl font-light glow-text" style={{color: '#00ffc8'}}>Symbolic Meanings</h3>
                {interpretation.matchedSymbols.map((symbol, index) => (
                  <Card 
                    key={index} 
                    className="backdrop-blur-sm p-6 space-y-4"
                    style={{backgroundColor: '#171717', borderColor: '#272727'}}
                  >
                    <div>
                      <h4 className="text-lg font-medium mb-2" style={{color: '#00ffc8'}}>Meanings</h4>
                      <ul className="space-y-2">
                        {symbol.meanings.map((meaning, idx) => (
                          <li key={idx} className="flex items-start" style={{color: '#979797'}}>
                            <span className="mr-2" style={{color: '#00ffc8'}}>•</span>
                            {meaning}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-lg font-medium mb-2" style={{color: '#00ffc8'}}>Therapeutic Insight</h4>
                      <p className="leading-relaxed" style={{color: '#979797'}}>
                        {symbol.therapeuticInsight}
                      </p>
                    </div>

                    <div className="pt-2 border-t" style={{borderColor: '#272727'}}>
                      <p className="text-sm italic" style={{color: '#979797', opacity: 0.7}}>— {symbol.source}</p>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            <div className="flex justify-center pt-6">
              <Button
                onClick={onBack}
                size="lg"
                className="glow-button"
                style={{backgroundColor: '#00ffc8', color: '#0d0d0d'}}
              >
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6" style={{backgroundColor: '#0d0d0d', color: '#979797'}}>
      <div className="max-w-2xl mx-auto">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 hover:bg-white/5"
          style={{color: '#979797'}}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="space-y-8">
          <div className="text-center space-y-4">
            <div className="relative inline-block">
              <div className="absolute inset-0 blur-2xl rounded-full glow-accent" />
              <Moon className="w-16 h-16 relative z-10 mx-auto" style={{color: '#00ffc8'}} strokeWidth={1} />
            </div>
            <h2 className="text-3xl font-light glow-text" style={{color: '#00ffc8'}}>Dream Journal</h2>
            <p className="font-light" style={{color: '#979797', opacity: 0.8}}>
              Capture your dream while the memory is fresh
            </p>
          </div>

          <Card className="backdrop-blur-sm p-6" style={{backgroundColor: '#171717', borderColor: '#272727'}}>
            <Textarea
              value={dreamText}
              onChange={(e) => setDreamText(e.target.value)}
              placeholder="Describe your dream in detail... What did you see? How did you feel? What happened?"
              className="min-h-[300px] bg-transparent resize-none text-lg leading-relaxed"
              style={{borderColor: '#272727', color: '#979797'}}
            />
          </Card>

          <div className="flex justify-center">
            <Button
              onClick={handleSave}
              disabled={!dreamText.trim()}
              size="lg"
              className="glow-button disabled:opacity-30"
              style={{backgroundColor: '#00ffc8', color: '#0d0d0d'}}
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Interpret Dream
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
