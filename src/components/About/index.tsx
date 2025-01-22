import React from "react";
import { useLanguage } from "@/context/LanguageContext";

const AboutMe: React.FC = () => {
  const { translations } = useLanguage();

  return (
    <section className="flex flex-col lg:flex-row md:mt-[71px] justify-center items-center pb-[160px] p-8" id="sobre">
      <img
        className="md:w-[712px] md:h-[811px]"
        src="/assets/David.png"
        alt="David"
      />
      <div className="flex flex-col text-center justify-center items-center gap-10 lg:ml-[71px] md:w-[590px] md:h-[348px]">
        <h1 className="font-bold font-antoniah text-3xl mt-12">{translations.about.title}</h1>
        <p className="text-xl">{translations.about.paragraph1}</p>
        <p className="text-xl">{translations.about.paragraph2}</p>
        <p className="text-xl">{translations.about.paragraph3}</p>
      </div>
    </section>
  );
};

export default AboutMe;
