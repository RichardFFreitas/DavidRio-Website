import React, { createContext, useContext, useState, ReactNode } from 'react';
import ptBR from '../locales/pt-BR';
import enUS from '../locales/en-US';
import esES from '../locales/es-ES';

type LanguageContextType = {
  language: string;
  setLanguage: (language: string) => void;
  translations: Record<string, any>;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<string>('pt-BR');

  const translations = language === 'pt-BR' ? ptBR : language === 'en-US' ? enUS : esES;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, translations }}>
      {children}
    </LanguageContext.Provider>
  );
};
