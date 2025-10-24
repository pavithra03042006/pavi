import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Service } from "@/data/services";

interface ServiceCardProps {
  service: Service;
  onAdd: (service: Service) => void;
}

const ServiceCard = ({ service, onAdd }: ServiceCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-lg font-semibold">{service.title}</h3>
              {service.badge && (
                <Badge className="bg-foreground text-background text-xs">
                  {service.badge}
                </Badge>
              )}
            </div>
            
            <div className="flex items-center gap-2 text-sm mb-3">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-warning text-warning" />
                <span className="font-medium">{service.rating}</span>
              </div>
              <span className="text-muted-foreground">({service.reviews} reviews)</span>
            </div>

            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold">₹{service.price}</span>
                {service.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    ₹{service.originalPrice}
                  </span>
                )}
              </div>
              <span className="text-sm text-muted-foreground">• {service.duration}</span>
            </div>

            {service.pricePerUnit && (
              <div className="flex items-center gap-1 mb-3">
                <Badge variant="outline" className="bg-accent/10 text-accent border-accent">
                  {service.pricePerUnit}
                </Badge>
              </div>
            )}

            <ul className="space-y-1 mb-4">
              {service.description.map((desc, index) => (
                <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>{desc}</span>
                </li>
              ))}
            </ul>

            <Button
              variant="link"
              className="px-0 text-primary h-auto"
            >
              View details
            </Button>
          </div>

          {service.image && (
            <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        <Button
          onClick={() => onAdd(service)}
          className="w-full mt-4"
        >
          Add
        </Button>
      </CardContent>
    </Card>
  );
};

export default ServiceCard;
