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
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent/5 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4 text-center relative z-10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight" style={{ color: "var(--text-primary)" }}>
          {title}
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-12 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {subtitle}
        </p>
        {customCTAs ? (
          customCTAs
        ) : (
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <Button
              asChild
              size="lg"
              className="px-10 py-7 text-lg shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 bg-primary hover:bg-primary-hover text-primary-foreground"
            >
              <Link to={ctaLink}>{ctaText}</Link>
            </Button>
            {secondaryCTALink && secondaryCTAText && (
              <Button
                asChild
                variant="outline"
                size="lg"
                className="px-10 py-7 text-lg transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: "var(--bg-primary)",
                  border: "1px solid var(--border-light)",
                  color: "var(--text-primary)",
                }}
              >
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

