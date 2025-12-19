import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../i18n/translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    // Initialize language from localStorage, default to 'en'
    const [language, setLanguage] = useState(() => {
        try {
            const savedLanguage = localStorage.getItem('language');
            return savedLanguage || 'en';
        } catch (error) {
            console.error('Error accessing localStorage:', error);
            return 'en';
        }
    });

    // Update localStorage whenever language changes
    useEffect(() => {
        try {
            localStorage.setItem('language', language);
        } catch (error) {
            console.error('Error saving to localStorage:', error);
        }
    }, [language]);

    const toggleLanguage = () => {
        setLanguage((prev) => (prev === 'en' ? 'th' : 'en'));
    };

    const t = (path) => {
        const keys = path.split('.');
        let current = translations[language];
        for (const key of keys) {
            if (current[key] === undefined) {
                console.warn(`Translation key missing: ${path} for language ${language}`);
                return path;
            }
            current = current[key];
        }
        return current;
    };

    const value = {
        language,
        toggleLanguage,
        t,
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
