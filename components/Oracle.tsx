
import React, { useState } from 'react';
import { generateRitual } from '../services/geminiService';
import { MotionWrapper } from './MotionWrapper';

export const Oracle: React.FC = () => {
  const [mood, setMood] = useState('');
  const [result, setResult] = useState<{title: string, ritual: string, sensoryElement: string} | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood) return;
    setLoading(true);
    const data = await generateRitual(mood);
    setResult(data);
    setLoading(false);
  };

  return (
    <section className="py-40 bg-muted/20 relative">
      <div className="max-w-4xl mx-auto px-8">
        <MotionWrapper>
          <div className="text-center mb-16">
            <span className="font-display italic text-primary tracking-widest-xl uppercase text-xs mb-4 block">The Oracle</span>
            <h2 className="font-display text-4xl md:text-6xl text-stone mb-8">Define your current state.</h2>
          </div>
        </MotionWrapper>

        <MotionWrapper delay={0.2}>
          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-center justify-center">
            <input 
              type="text" 
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              placeholder="How does your soul feel today?"
              className="bg-transparent border-b border-stone/20 py-4 px-2 w-full md:w-96 focus:outline-none focus:border-primary transition-colors font-display text-stone placeholder:text-stone/30 text-xl"
            />
            <button 
              type="submit"
              disabled={loading}
              className="w-full md:w-auto bg-primary text-charcoal font-bold py-4 px-10 hover:bg-white transition-all tracking-widest uppercase text-xs disabled:opacity-50"
            >
              {loading ? 'Consulting...' : 'Reveal'}
            </button>
          </form>
        </MotionWrapper>

        {result && (
          <MotionWrapper className="mt-20 max-w-2xl mx-auto text-center">
            <h3 className="font-display italic text-2xl text-primary mb-6">{result.title}</h3>
            <p className="font-display text-xl leading-relaxed opacity-80 mb-8 italic">
              "{result.ritual}"
            </p>
            <div className="flex items-center justify-center gap-2 opacity-50">
              <div className="h-[1px] w-8 bg-primary"></div>
              <span className="text-[10px] uppercase tracking-widest">{result.sensoryElement}</span>
              <div className="h-[1px] w-8 bg-primary"></div>
            </div>
          </MotionWrapper>
        )}
      </div>
    </section>
  );
};
