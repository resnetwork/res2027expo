import React, { useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import PolicyPageRU from './PolicyPageRU';
import PolicyPageKK from './PolicyPageKK';
import PolicyPageEN from './PolicyPageEN';
import PolicyPageZH from './PolicyPageZH';

const PolicyPage = ({ onOpenModal }) => {
  const { language } = useLanguage();

  // Ссылка https://res-expo.com/policy#delete (инструкция по удалению данных для Meta):
  // текст рисуется после загрузки скрипта, поэтому прокручиваем к якорю сами.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView();
  }, [language]);

  if (language === 'kk') return <PolicyPageKK onOpenModal={onOpenModal} />;
  if (language === 'en') return <PolicyPageEN onOpenModal={onOpenModal} />;
  if (language === 'zh') return <PolicyPageZH onOpenModal={onOpenModal} />;
  return <PolicyPageRU onOpenModal={onOpenModal} />;
};

export default PolicyPage;
