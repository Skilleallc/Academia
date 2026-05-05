import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface HeroProps {
  title: string;
  subtitle: string;
  ctaLink: string;
  ctaText: string;
  secondaryCTALink?: string;
  secondaryCTAText?: string;
  bgClass?: string;
  customCTAs?: React.ReactNode;
}

const Hero = ({
  title,
  subtitle,
  ctaLink,
  ctaText,
  secondaryCTALink,
  secondaryCTAText,
  bgClass = "gradient-bg-hero",
  customCTAs,
}: HeroProps) => {
  return (
    <section className={`py-24 lg:py-32 ${bgClass} relative overflow-hidden`}>
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-secondary/5 rounded-full blur-3xl -z-10" />
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 gradient-text leading-tight">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto mb-12 leading-relaxed">
          {subtitle}
        </p>
        {customCTAs ? (
          customCTAs
        ) : (
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <Button asChild size="lg" className="px-10 py-7 text-lg shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-105 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70">
              <Link to={ctaLink}>{ctaText}</Link>
            </Button>
            {secondaryCTALink && secondaryCTAText && (
              <Button asChild variant="outline" size="lg" className="px-10 py-7 text-lg border-2 border-slate-300 hover:border-secondary hover:bg-secondary/5 transition-all duration-300 hover:scale-105">
                <Link to={secondaryCTALink}>{secondaryCTAText}</Link>
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;
