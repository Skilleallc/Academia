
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
}

const Hero = ({
  title,
  subtitle,
  ctaLink,
  ctaText,
  secondaryCTALink,
  secondaryCTAText,
  bgClass = "bg-gradient-to-r from-blue-50 to-blue-100",
}: HeroProps) => {
  return (
    <section className={`py-20 ${bgClass}`}>
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 gradient-text">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-10">
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Button asChild size="lg" className="px-8 py-6 text-base">
            <Link to={ctaLink}>{ctaText}</Link>
          </Button>
          {secondaryCTALink && secondaryCTAText && (
            <Button asChild variant="outline" size="lg" className="px-8 py-6 text-base">
              <Link to={secondaryCTALink}>{secondaryCTAText}</Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
