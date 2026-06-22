
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  link: string;
  linkText: string;
  index: number;
}

const ServiceCard = ({
  title,
  description,
  icon: Icon,
  link,
  linkText,
  index,
}: ServiceCardProps) => {
  return (
    <Card className="transition-all duration-500 hover:shadow-strong h-full flex flex-col animate-fade-up group hover:scale-[1.02] border-0 shadow-soft bg-gradient-to-br from-white to-slate-50/50" style={{ animationDelay: `${index * 150}ms` }}>
      <CardHeader className="pb-4">
        <div className="mb-6 bg-gradient-to-br from-primary/15 to-primary/5 rounded-2xl w-16 h-16 flex items-center justify-center group-hover:from-primary/20 group-hover:to-primary/10 transition-all duration-300">
          <Icon size={28} className="text-primary group-hover:scale-110 transition-transform duration-300" />
        </div>
        <CardTitle className="text-2xl text-slate-800 group-hover:text-slate-900 transition-colors">{title}</CardTitle>
        <CardDescription className="text-base text-slate-600 leading-relaxed">{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="text-gray-600"></div>
      </CardContent>
      <CardFooter className="pt-0">
        <Button asChild variant="outline" className="w-full border-2 border-primary/20 hover:border-primary hover:bg-primary hover:text-foreground transition-all duration-300 text-primary font-semibold">
          <Link to={link}>{linkText}</Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ServiceCard;
