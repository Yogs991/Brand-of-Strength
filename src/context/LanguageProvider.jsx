import { useState, useEffect } from "react";
import translations from "./translations.js";
import {LanguageContext} from "./context.js";

export const LanguageProvider =({children})=>{
    const [lang, setLang] = useState(()=> localStorage.getItem('lang') || 'en');

    useEffect(()=>{
        localStorage.setItem('lang', lang);
        document.documentElement.lang = lang;
    },[lang]);

    const t = (key) => translations[lang]?.[key] ?? translations.en[key] ?? key;

    return(
        <LanguageContext.Provider value={{lang, setLang, t}}>
            {children}
        </LanguageContext.Provider>
    )
};