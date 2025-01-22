import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import brFlag from '/assets/flags/Brasil.png';
import usFlag from '/assets/flags/EstadosUnidos.png';
import esFlag from '/assets/flags/Espanha.png';

const Header: React.FC = () => {
  const { language, setLanguage, translations } = useLanguage();

  const getFlagSrc = (value: string): string => {
    switch (value) {
      case 'pt-BR':
        return brFlag;
      case 'en-US':
        return usFlag;
      case 'es-ES':
        return esFlag;
      default:
        return brFlag;
    }
  };

  return (
    <header className="sticky top-0 z-50 flex h-[108px] items-center justify-between px-6 py-4 bg-[#FF9800] shadow-md">
      <div className="flex justify-center items-center">
        <img src="assets/Logo.png" alt="Logo da empresa" className="h-auto w-[96px]" />
      </div>

      <nav className="hidden md:flex space-x-6">
        <a href="#city-tour" className="text-2xl font-antoniah  font-bold text-[#212121] hover:text-blue-700">
          {translations.header.cityTour}
        </a>
        <a href="#transfer" className="text-2xl font-antoniah font-bold text-[#212121] hover:text-blue-700">
          {translations.header.transfer}
        </a>
        <a href="#sobre" className="text-2xl font-antoniah font-bold text-[#212121] hover:text-blue-700">
          {translations.header.about}
        </a>
        <a href="#contato" className="text-2xl font-antoniah font-bold text-[#212121] hover:text-blue-700">
          {translations.header.contact}
        </a>
      </nav>

      <Select 
        defaultValue={language} 
        onValueChange={(value) => setLanguage(value)}
      >
        <SelectTrigger aria-label='Flag' className="w-[80px]">
          <SelectValue>
            <img
              src={getFlagSrc(language)}
              alt={language === 'pt-BR' ? 'Português' : language === 'en-US' ? 'English' : 'Español'}
              width={24}
              height={16}
            />
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="pt-BR" >
            <img src={brFlag} alt="Português" width={24} height={16} />
          </SelectItem>
          <SelectItem value="en-US">
            <img src={usFlag} alt="English" width={24} height={16} />
          </SelectItem>
          <SelectItem value="es-ES">
            <img src={esFlag} alt="Español" width={24} height={16} />
          </SelectItem>
        </SelectContent>
      </Select>
    </header>
  );
}

export default Header;
