'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import en from 'i18n/en';

const LanguageContext = createContext(null);
const REGION_KEY = 'latasoft.region';
const defaultLang = region => region === 'LATAM' ? 'en' : 'es';

// La región se recuerda por pestaña. El idioma se puede cambiar sin cambiar de mercado.
function saveRegion(region, lang) {
  try {
    sessionStorage.setItem(REGION_KEY, JSON.stringify({ region, lang }));
  } catch {
    // Si no hay almacenamiento, la navegación interna conserva el estado de React.
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState('es');
  const [region, setRegion] = useState(null);
  const [regionReady, setRegionReady] = useState(false);
  const regionDialog = useRef(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(REGION_KEY));
      if (['CL', 'MX', 'LATAM'].includes(saved?.region)) {
        setRegion(saved.region);
        setLangState(['es', 'en'].includes(saved.lang) ? saved.lang : defaultLang(saved.region));
      } else if (localStorage.getItem('lang') === 'en') {
        setLangState('en');
      }
    } catch {
      // Los datos inválidos o bloqueados no impiden elegir una región.
    }
    setRegionReady(true);
  }, []);

  // Actualiza el atributo lang de la página (ayuda a Google y a lectores de pantalla)
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (newLang) => {
    setLangState(newLang);
    if (region) saveRegion(region, newLang);
    try {
      localStorage.setItem('lang', newLang);
    } catch (e) {}
  };

  const selectRegion = (nextRegion) => {
    const nextLang = nextRegion === region ? lang : defaultLang(nextRegion);
    setRegion(nextRegion);
    setLangState(nextLang);
    saveRegion(nextRegion, nextLang);
    regionDialog.current?.close();
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, region, regionReady, selectRegion, regionDialog }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}

// t('texto en español') devuelve el texto en el idioma elegido
export function useT() {
  const { lang } = useLang();
  return (texto) => (lang === 'en' ? en[texto] ?? texto : texto);
}
