"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { trackEvent, getAnonymousToken } from "@/lib/analytics";
import { useEffect, useState } from "react";
import { StarField } from "./StarField";

function FloatingOrb({ delay, size, x, y }: { delay: number; size: number; x: number; y: number }) {
  return (
    <div
      className="absolute rounded-full bg-gradient-to-br from-accent/20 to-purple-500/10 blur-2xl animate-float pointer-events-none"
      style={{
        width: size,
        height: size,
        left: `${x}%`,
        top: `${y}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${12 + delay}s`,
      }}
    />
  );
}

function BreathingRing() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
      <div className="absolute w-[600px] h-[600px] rounded-full border border-accent/10 animate-breathe" />
      <div className="absolute w-[500px] h-[500px] rounded-full border border-accent/15 animate-breathe-delayed" />
      <div className="absolute w-[400px] h-[400px] rounded-full border border-accent/20 animate-breathe" style={{ animationDelay: '1s' }} />
    </div>
  );
}

export function Hero() {
  const router = useRouter();
  const { landing } = siteConfig;
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    trackEvent("landing_view", { anonymousToken: getAnonymousToken() });
    setIsVisible(true);
  }, []);

  const handleBegin = () => {
    trackEvent("begin_click", { anonymousToken: getAnonymousToken() });
    router.push("/begin");
  };

  return (
    <div className="flex flex-col relative overflow-hidden">
      {/* Star field background */}
      <StarField />

      {/* Soft floating orbs */}
      <div className="fixed inset-0 pointer-events-none">
        <FloatingOrb delay={0} size={400} x={5} y={15} />
        <FloatingOrb delay={3} size={300} x={75} y={55} />
        <FloatingOrb delay={5} size={350} x={55} y={5} />
        <FloatingOrb delay={2} size={250} x={15} y={65} />
        <FloatingOrb delay={4} size={280} x={85} y={25} />
      </div>

      {/* Hero Section */}
      <section className="relative px-6 pt-20 pb-32 sm:pt-32 sm:pb-40 min-h-[80vh] flex items-center justify-center">
        <BreathingRing />

        <div className={`max-w-3xl mx-auto text-center relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Ethereal accent */}
          <div className="mb-8 flex justify-center">
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-accent/60 to-transparent animate-pulse-slow" />
          </div>

          {/* Main headline */}
          <h1 className="font-[family-name:var(--font-crimson)] text-4xl sm:text-5xl md:text-6xl text-foreground leading-tight mb-8 animate-glow">
            {landing.headline}
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-muted leading-relaxed mb-12 max-w-2xl mx-auto opacity-90">
            {landing.subheadline}
          </p>

          {/* CTA Button with glow */}
          <div className="relative inline-block group">
            <div className="absolute -inset-1 bg-gradient-to-r from-accent/50 via-purple-500/50 to-accent/50 rounded-lg blur-md opacity-60 group-hover:opacity-100 transition-opacity animate-pulse-slow" />
            <Button onClick={handleBegin} size="lg" className="relative min-w-[220px] text-lg">
              {landing.cta}
            </Button>
          </div>

          {/* Social proof with subtle animation */}
          <p className="mt-12 text-sm text-muted/60 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            {landing.socialProof}
          </p>
        </div>
      </section>

      {/* Divider */}
      <div className="relative h-24">
        <div className="absolute inset-x-0 top-1/2 h-[1px] bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      {/* How it works */}
      <section className="relative px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[family-name:var(--font-crimson)] text-3xl sm:text-4xl text-foreground text-center mb-20 animate-glow">
            The Journey Within
          </h2>

          <div className="grid sm:grid-cols-3 gap-16 sm:gap-8">
            {landing.features.map((feature, index) => (
              <div
                key={index}
                className="text-center group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Glowing step indicator */}
                <div className="relative w-16 h-16 mx-auto mb-8">
                  <div className="absolute inset-0 rounded-full bg-accent/20 blur-md animate-breathe" />
                  <div className="relative w-full h-full rounded-full bg-card border border-accent/30 flex items-center justify-center group-hover:border-accent/60 transition-colors">
                    <span className="font-[family-name:var(--font-crimson)] text-2xl text-accent">
                      {index + 1}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-[family-name:var(--font-crimson)] text-2xl text-foreground mb-4">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial / Trust */}
      <section className="relative px-6 py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent pointer-events-none" />
        <div className="max-w-2xl mx-auto text-center relative">
          {/* Decorative quotes */}
          <span className="text-6xl text-accent/20 font-serif absolute -top-4 left-1/2 -translate-x-1/2">&ldquo;</span>

          <blockquote className="font-[family-name:var(--font-crimson)] text-2xl sm:text-3xl text-foreground/90 leading-relaxed italic mb-8 pt-8">
            I didn&apos;t expect to feel so seen by my own words.
          </blockquote>
          <p className="text-sm text-muted">
            — A moment of clarity
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative px-6 py-28">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent/5 blur-3xl animate-breathe" />
        </div>

        <div className="max-w-2xl mx-auto text-center relative z-10">
          <h2 className="font-[family-name:var(--font-crimson)] text-3xl sm:text-4xl text-foreground mb-8 animate-glow">
            Your inner world awaits
          </h2>
          <p className="text-muted mb-10 leading-relaxed text-lg">
            A quiet moment of reflection. No account needed.
          </p>

          <div className="relative inline-block group">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/50 via-accent/50 to-purple-500/50 rounded-lg blur-md opacity-60 group-hover:opacity-100 transition-opacity animate-pulse-slow" />
            <Button onClick={handleBegin} size="lg" className="relative min-w-[220px] text-lg">
              Begin your journey
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
