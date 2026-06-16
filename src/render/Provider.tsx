import { FunctionComponent } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { IntlProvider } from 'preact-i18n';
import { events } from '@adobe-commerce/event-bus';
import en_US from '../i18n/en_US.json' with { type: 'json' };

type Lang = 'en_US';

const langDefinitions: Record<string, typeof en_US> = {
  en_US,
};

interface ProviderProps {
  children?: any;
}

export const Provider: FunctionComponent<ProviderProps> = ({ children }) => {
  const [lang, setLang] = useState<Lang>('en_US');

  useEffect(() => {
    const localeEvent = events.on(
      'locale',
      (locale: string) => setLang(locale as Lang),
      { eager: true }
    );
    return () => { localeEvent?.off(); };
  }, []);

  const definition = langDefinitions[lang] ?? en_US;

  return (
    <IntlProvider definition={definition}>
      {children}
    </IntlProvider>
  );
};