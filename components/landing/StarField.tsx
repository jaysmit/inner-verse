"use client";

import { useEffect, useState } from "react";

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  animationDuration: number;
  animationDelay: number;
  type: 'slow' | 'medium' | 'fast';
}

function generateStars(count: number): Star[] {
  const stars: Star[] = [];

  for (let i = 0; i < count; i++) {
    const type = i % 3 === 0 ? 'slow' : i % 3 === 1 ? 'medium' : 'fast';

    stars.push({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.3,
      animationDuration: type === 'slow' ? 8 + Math.random() * 4 : type === 'medium' ? 4 + Math.random() * 3 : 2 + Math.random() * 2,
      animationDelay: Math.random() * 5,
      type,
    });
  }

  return stars;
}

export function StarField() {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    setStars(generateStars(80));
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Ambient glow layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.02] to-transparent" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/[0.03] rounded-full blur-3xl animate-ambient-drift" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-500/[0.03] rounded-full blur-3xl animate-ambient-drift-reverse" />

      {/* Star layers */}
      {stars.map((star) => (
        <div
          key={star.id}
          className={`absolute rounded-full ${
            star.type === 'slow'
              ? 'animate-star-pulse-slow'
              : star.type === 'medium'
                ? 'animate-star-pulse-medium'
                : 'animate-star-pulse-fast'
          }`}
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            backgroundColor: star.type === 'slow'
              ? 'rgba(255, 255, 255, 0.9)'
              : star.type === 'medium'
                ? 'rgba(200, 220, 255, 0.8)'
                : 'rgba(180, 200, 255, 0.7)',
            boxShadow: star.type === 'slow'
              ? `0 0 ${star.size * 3}px rgba(255, 255, 255, 0.6), 0 0 ${star.size * 6}px rgba(200, 220, 255, 0.3)`
              : star.type === 'medium'
                ? `0 0 ${star.size * 2}px rgba(200, 220, 255, 0.5)`
                : `0 0 ${star.size}px rgba(180, 200, 255, 0.4)`,
            animationDuration: `${star.animationDuration}s`,
            animationDelay: `${star.animationDelay}s`,
            opacity: star.opacity,
          }}
        />
      ))}

      {/* Larger accent stars - slower, more prominent */}
      <div className="absolute w-1 h-1 bg-white rounded-full animate-star-breathe"
           style={{ left: '15%', top: '20%', boxShadow: '0 0 10px 2px rgba(255,255,255,0.6), 0 0 20px 4px rgba(100,150,255,0.3)' }} />
      <div className="absolute w-1.5 h-1.5 bg-white rounded-full animate-star-breathe-alt"
           style={{ left: '80%', top: '15%', boxShadow: '0 0 12px 3px rgba(255,255,255,0.5), 0 0 25px 5px rgba(150,100,255,0.3)', animationDelay: '2s' }} />
      <div className="absolute w-1 h-1 bg-white rounded-full animate-star-breathe"
           style={{ left: '65%', top: '45%', boxShadow: '0 0 8px 2px rgba(255,255,255,0.5), 0 0 18px 4px rgba(100,200,255,0.2)', animationDelay: '4s' }} />
      <div className="absolute w-1.5 h-1.5 bg-white rounded-full animate-star-breathe-alt"
           style={{ left: '25%', top: '70%', boxShadow: '0 0 10px 2px rgba(255,255,255,0.6), 0 0 22px 5px rgba(200,150,255,0.3)', animationDelay: '1s' }} />
      <div className="absolute w-1 h-1 bg-white rounded-full animate-star-breathe"
           style={{ left: '90%', top: '60%', boxShadow: '0 0 8px 2px rgba(255,255,255,0.5), 0 0 16px 3px rgba(100,180,255,0.3)', animationDelay: '3s' }} />
      <div className="absolute w-0.5 h-0.5 bg-white rounded-full animate-star-breathe-alt"
           style={{ left: '45%', top: '85%', boxShadow: '0 0 6px 1px rgba(255,255,255,0.5), 0 0 12px 2px rgba(150,200,255,0.2)', animationDelay: '5s' }} />
      <div className="absolute w-1 h-1 bg-white rounded-full animate-star-breathe"
           style={{ left: '5%', top: '50%', boxShadow: '0 0 10px 2px rgba(255,255,255,0.6), 0 0 20px 4px rgba(180,150,255,0.3)', animationDelay: '2.5s' }} />
      <div className="absolute w-1.5 h-1.5 bg-white rounded-full animate-star-breathe-alt"
           style={{ left: '55%', top: '10%', boxShadow: '0 0 12px 3px rgba(255,255,255,0.5), 0 0 24px 5px rgba(100,150,255,0.3)', animationDelay: '0.5s' }} />
    </div>
  );
}
