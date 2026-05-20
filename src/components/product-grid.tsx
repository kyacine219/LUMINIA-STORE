
"use client";

import Image from "next/image";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const PRODUCTS = [
  { id: "lilly-noire", name: "Lilly Dress Noire", price: 4900 },
  { id: "lilly-pink", name: "Lilly Dress Pink", price: 4900 },
  { id: "lilly-blue", name: "Lilly Dress BLUE", price: 4900 },
  { id: "vintage-pink", name: "VINTAGE DRESS PINK", price: 4000 },
  { id: "vintage-noir", name: "VINTAGE DRESS NOIR", price: 4000 },
];

interface ProductGridProps {
  selectedProducts: string[];
  onToggle: (id: string) => void;
}

export function ProductGrid({ selectedProducts, onToggle }: ProductGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4">
      {PRODUCTS.map((product) => {
        const image = PlaceHolderImages.find((img) => img.id === product.id);
        const isSelected = selectedProducts.includes(product.id);

        return (
          <Card
            key={product.id}
            className={cn(
              "overflow-hidden cursor-pointer transition-all duration-300 border-2 group",
              isSelected ? "border-accent ring-2 ring-accent/20" : "border-transparent hover:border-accent/30"
            )}
            onClick={() => onToggle(product.id)}
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={image?.imageUrl || ""}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                data-ai-hint={image?.imageHint}
              />
              <div className="absolute top-2 right-2 z-10">
                <div className={cn(
                  "h-6 w-6 rounded-full border-2 flex items-center justify-center transition-colors shadow-sm",
                  isSelected ? "bg-accent border-accent" : "bg-white/80 border-white"
                )}>
                  {isSelected && <div className="h-2 w-2 rounded-full bg-white" />}
                </div>
              </div>
            </div>
            <CardContent className="p-3 bg-white">
              <h3 className="text-sm font-semibold truncate font-headline">{product.name}</h3>
              <p className="text-accent font-bold mt-1 text-sm">{product.price} DA</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
