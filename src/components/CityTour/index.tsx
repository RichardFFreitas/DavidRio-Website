import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  Card,
  CardContent,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";



const CityTourCarousel: React.FC = () => {
  const { translations } = useLanguage();

  const msg = "https://wa.me/5521964347749?text=Oi%2C%20vim%20pelo%20seu%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20city%20tour"

  return (
    <section id="city-tour" className="py-12 px-12 md:px-0">
      <div className="container mx-auto">
        <h2 className="text-3xl font-antoniah font-bold text-center mb-8">
          {translations.carousel.title}
        </h2>
        <div className="w-full mb-4 border border-black/60 " />
        <Carousel className="w-full max-w-xl mx-auto">
          <CarouselContent>
            {translations.carousel.cards.map((card: any, index: any) => (
              <CarouselItem key={index} className="">
                <Card className="bg-[#F57C00]">
                    <img
                      src={card.image}
                      alt={card.place}
                      className="w-full h-[392px] md:h-[592px] object-cover rounded-t-lg"
                    />
                  <CardContent>
                    <CardTitle className="text-xl mt-2">{card.place}</CardTitle>
                    <p className="text-sm text-black-500 mb-2">{card.state}</p>
                  </CardContent>
                  <CardFooter>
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
          <CarouselPrevious className="" />
          <CarouselNext className=" " />
        </Carousel>
      </div>
    </section>
  );
};

export default CityTourCarousel;
