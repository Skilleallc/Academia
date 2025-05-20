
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
    <Card className="transition-all duration-300 hover:shadow-lg h-full flex flex-col animate-fade-up" style={{ animationDelay: `${index * 150}ms` }}>
      <CardHeader>
        <div className="mb-4 bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center">
          <Icon size={24} className="text-primary" />
        </div>
        <CardTitle className="text-2xl">{title}</CardTitle>
        <CardDescription className="text-base">{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="text-gray-600"></div>
      </CardContent>
      <CardFooter>
        <Button asChild variant="secondary" className="w-full">
          <Link to={link}>{linkText}</Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ServiceCard;
