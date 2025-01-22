import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const TransferCard: React.FC = () => {
  const { translations } = useLanguage();

  const msg =
    "https://wa.me/5521964347749?text=Oi%2C%20vim%20pelo%20seu%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20transfer";

  return (
    <div id="transfer" className="p-12">
      <h1 className="text-3xl font-antoniah font-bold text-center mb-8">Transfer</h1>
      <div className="w-full mb-4 border border-black/60" />
      <Carousel className="w-full max-w-xl mx-auto">
        <CarouselContent>
          {translations.transfer.cards.map((card: any, index: any) => (
            <CarouselItem key={index}>
              <Card className="bg-[#F57C00] h-[442px] overflow-hidden shadow-lg">
                <img
                  src={card.image}
                  alt={`Transfer ${index + 1}`}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-2">{card.title}</h2>
                  <p className="text-base mb-4">{card.description}</p>
                </CardContent>
                <CardFooter className="px-6 py-4">
                  <a className="w-full" href={msg}>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      {card.button}
                    </Button>
                  </a>
                </CardFooter>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
};

export default TransferCard;
